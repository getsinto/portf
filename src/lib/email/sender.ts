import { Resend } from "resend";
import {
  getWelcomeEmailHtml,
  getOrderConfirmationEmailHtml,
  getOrderStatusUpdateEmailHtml,
  getOrderCompletedEmailHtml,
  getEmailPlainText,
} from "./templates";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(to: string, name: string): Promise<boolean> {
  try {
    const html = getWelcomeEmailHtml({ name, email: to });
    const text = getEmailPlainText(html);

    await resend.emails.send({
      from: "Shahid Mehmood Portfolio <onboarding@resend.dev>",
      to,
      subject: "Welcome to My Portfolio!",
      html,
      text,
    });

    return true;
  } catch (error) {
    console.error("Error sending welcome email:", error);
    return false;
  }
}

export async function sendOrderConfirmationEmail(data: {
  to: string;
  name: string;
  orderId: string;
  serviceName: string;
  amount: number;
}): Promise<boolean> {
  try {
    const html = getOrderConfirmationEmailHtml({
      orderId: data.orderId,
      serviceName: data.serviceName,
      amount: data.amount,
      name: data.name,
    });
    const text = getEmailPlainText(html);

    await resend.emails.send({
      from: "Shahid Mehmood Portfolio <onboarding@resend.dev>",
      to: data.to,
      subject: `Order Confirmation - ${data.orderId}`,
      html,
      text,
    });

    return true;
  } catch (error) {
    console.error("Error sending order confirmation email:", error);
    return false;
  }
}

export async function sendOrderStatusUpdateEmail(data: {
  to: string;
  name: string;
  orderId: string;
  progress: number;
  message: string;
}): Promise<boolean> {
  try {
    const html = getOrderStatusUpdateEmailHtml({
      name: data.name,
      orderId: data.orderId,
      progress: data.progress,
      message: data.message,
    });
    const text = getEmailPlainText(html);

    await resend.emails.send({
      from: "Shahid Mehmood Portfolio <onboarding@resend.dev>",
      to: data.to,
      subject: `Order Update - ${data.orderId}`,
      html,
      text,
    });

    return true;
  } catch (error) {
    console.error("Error sending order status update email:", error);
    return false;
  }
}

export async function sendOrderCompletedEmail(data: {
  to: string;
  name: string;
  orderId: string;
  downloadUrl?: string;
}): Promise<boolean> {
  try {
    const html = getOrderCompletedEmailHtml({
      name: data.name,
      orderId: data.orderId,
      downloadUrl: data.downloadUrl,
    });
    const text = getEmailPlainText(html);

    await resend.emails.send({
      from: "Shahid Mehmood Portfolio <onboarding@resend.dev>",
      to: data.to,
      subject: `Order Completed - ${data.orderId}`,
      html,
      text,
    });

    return true;
  } catch (error) {
    console.error("Error sending order completed email:", error);
    return false;
  }
}

export async function sendMessageNotification(data: {
  to: string;
  fromName: string;
  messagePreview: string;
}): Promise<boolean> {
  try {
    await resend.emails.send({
      from: "Shahid Mehmood Portfolio <onboarding@resend.dev>",
      to: data.to,
      subject: `New Message from ${data.fromName}`,
      html: `
        <h2>New Message</h2>
        <p>You have a new message from ${data.fromName}:</p>
        <p>"${data.messagePreview}"</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/messages">View Messages</a>
      `,
    });

    return true;
  } catch (error) {
    console.error("Error sending message notification:", error);
    return false;
  }
}

export async function sendContactFormSubmission(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  adminEmail: string;
}): Promise<boolean> {
  try {
    await resend.emails.send({
      from: "Shahid Mehmood Portfolio <onboarding@resend.dev>",
      to: data.adminEmail,
      subject: `Contact Form: ${data.subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${data.name} (${data.email})</p>
        <p><strong>Subject:</strong> ${data.subject}</p>
        <p><strong>Message:</strong></p>
        <p>${data.message}</p>
      `,
    });

    return true;
  } catch (error) {
    console.error("Error sending contact form submission:", error);
    return false;
  }
}


