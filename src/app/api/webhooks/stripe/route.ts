import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import dbConnect from "@/lib/db/mongodb";
import Order from "@/lib/db/models/Order";
import User from "@/lib/db/models/User";
import {
  sendOrderConfirmationEmail,
  sendOrderStatusUpdateEmail,
} from "@/lib/email/sender";

export async function POST(req: Request) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return new NextResponse("No signature", { status: 400 });
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error(`Webhook signature verification failed:`, err.message);
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as any;

        await dbConnect();

        // Get user by email
        const user = await User.findOne({ email: session.customer_details.email });

        if (user) {
          // Create order in database
          const order = await Order.create({
            userId: user._id,
            serviceId: session.metadata.serviceId,
            status: "pending",
            price: session.amount_total / 100,
            stripePaymentId: session.payment_intent,
            projectDetails: {
              title: session.metadata.projectTitle || "",
              requirements: session.metadata.projectRequirements || "",
              deadline: session.metadata.deadline ? new Date(session.metadata.deadline) : undefined,
            },
            progress: 0,
          });

          // Send confirmation email
          await sendOrderConfirmationEmail({
            to: user.email,
            name: user.name,
            orderId: order._id.toString(),
            serviceName: session.metadata.serviceName || "Service",
            amount: order.price,
          });

          console.log("Order created:", order._id);
        }

        break;
      }

      case "payment_intent.succeeded": {
        const paymentIntent = event.data.object as any;

        await dbConnect();

        // Update order status
        const order = await Order.findOneAndUpdate(
          { stripePaymentId: paymentIntent.id },
          { status: "in-progress" },
          { new: true }
        );

        if (order) {
          // Populate user
          await order.populate("userId");

          // Send update email to client
          const user = order.userId as any;
          if (user?.email) {
            await sendOrderStatusUpdateEmail({
              to: user.email,
              name: user.name,
              orderId: order._id.toString(),
              progress: 10,
              message: "Payment confirmed. We've started working on your project!",
            });
          }
        }

        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object as any;

        console.error("Payment failed:", paymentIntent.id);

        // Send failure notification
        // Implementation here

        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}

