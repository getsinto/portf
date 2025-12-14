import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not defined");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-09-30.acacia",
  typescript: true,
});

// Create or retrieve Stripe customer
export async function createOrGetStripeCustomer(
  email: string,
  name: string,
  metadata?: Record<string, string>
): Promise<string> {
  // Check if customer exists
  const existingCustomers = await stripe.customers.list({
    email,
    limit: 1,
  });

  if (existingCustomers.data.length > 0) {
    return existingCustomers.data[0].id;
  }

  // Create new customer
  const customer = await stripe.customers.create({
    email,
    name,
    metadata,
  });

  return customer.id;
}

// Create Stripe Checkout session
export async function createCheckoutSession({
  serviceId,
  serviceName,
  amount,
  currency = "usd",
  customerId,
  metadata,
  successUrl,
  cancelUrl,
}: {
  serviceId: string;
  serviceName: string;
  amount: number;
  currency?: string;
  customerId?: string;
  metadata?: Record<string, string>;
  successUrl: string;
  cancelUrl: string;
}): Promise<string> {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    customer: customerId,
    line_items: [
      {
        price_data: {
          currency,
          product_data: {
            name: serviceName,
          },
          unit_amount: amount * 100, // Convert to cents
        },
        quantity: 1,
      },
    ],
    metadata,
    success_url: successUrl,
    cancel_url: cancelUrl,
    allow_promotion_codes: true,
  });

  return session.url!;
}

// Create payment intent for custom checkout
export async function createPaymentIntent({
  amount,
  currency = "usd",
  customerId,
  metadata,
}: {
  amount: number;
  currency?: string;
  customerId?: string;
  metadata?: Record<string, string>;
}): Promise<Stripe.PaymentIntent> {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount * 100, // Convert to cents
    currency,
    customer: customerId,
    metadata,
    automatic_payment_methods: {
      enabled: true,
    },
  });

  return paymentIntent;
}

// Retrieve payment intent
export async function retrievePaymentIntent(
  paymentIntentId: string
): Promise<Stripe.PaymentIntent> {
  return await stripe.paymentIntents.retrieve(paymentIntentId);
}

// Refund a payment
export async function createRefund(
  paymentIntentId: string,
  amount?: number,
  reason?: string
): Promise<Stripe.Refund> {
  return await stripe.refunds.create({
    payment_intent: paymentIntentId,
    amount: amount ? amount * 100 : undefined,
    reason: reason as Stripe.RefundCreateParams.Reason | undefined,
  });
}

// Create Stripe Product and Price
export async function createStripeProduct({
  name,
  description,
  metadata,
}: {
  name: string;
  description: string;
  metadata?: Record<string, string>;
}): Promise<{ productId: string; priceId: string }> {
  const product = await stripe.products.create({
    name,
    description,
    metadata,
  });

  const price = await stripe.prices.create({
    product: product.id,
    unit_amount: 0, // Will be updated
    currency: "usd",
  });

  return { productId: product.id, priceId: price.id };
}

// Update Stripe Product
export async function updateStripeProduct(
  productId: string,
  updates: Partial<Stripe.ProductUpdateParams>
): Promise<Stripe.Product> {
  return await stripe.products.update(productId, updates);
}

// Verify webhook signature
export function verifyWebhookSignature(
  payload: string | Buffer,
  signature: string,
  secret: string
): Stripe.Event {
  return stripe.webhooks.constructEvent(payload, signature, secret);
}


