export interface EmailData {
  name: string;
  email: string;
}

export function getWelcomeEmailHtml(data: EmailData) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Shahid's Portfolio</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #3B82F6;">Welcome, ${data.name}!</h1>
          <p>Thank you for joining my portfolio platform. I'm excited to work with you!</p>
          
          <h2>Getting Started</h2>
          <p>Here's how to make the most of your experience:</p>
          <ul>
            <li>Browse our services and find the perfect solution for your needs</li>
            <li>Place an order and track its progress in real-time</li>
            <li>Communicate with us directly through the dashboard</li>
          </ul>
          
          <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://your-domain.com'}/dashboard" 
             style="display: inline-block; background-color: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
            Go to Dashboard
          </a>
          
          <p>If you have any questions, feel free to reach out!</p>
          
          <p>Best regards,<br>Shahid Mehmood</p>
        </div>
      </body>
    </html>
  `;
}

export function getOrderConfirmationEmailHtml(data: {
  orderId: string;
  serviceName: string;
  amount: number;
  name: string;
}) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Order Confirmation</title>
      </head>
      <body style="font-family: -apple-system, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #3B82F6;">Order Confirmed</h1>
          
          <p>Hi ${data.name},</p>
          
          <p>Thank you for your order! We've received your payment and your project is now in queue.</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3>Order Details</h3>
            <p><strong>Order ID:</strong> ${data.orderId}</p>
            <p><strong>Service:</strong> ${data.serviceName}</p>
            <p><strong>Amount:</strong> $${data.amount.toLocaleString()}</p>
          </div>
          
          <p>What happens next:</p>
          <ol>
            <li>We'll review your order and requirements</li>
            <li>We'll send you an update within 24 hours</li>
            <li>You can track your order progress in your dashboard</li>
          </ol>
          
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/orders/${data.orderId}" 
             style="display: inline-block; background-color: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
            View Order
          </a>
          
          <p>Best regards,<br>Shahid Mehmood</p>
        </div>
      </body>
    </html>
  `;
}

export function getOrderStatusUpdateEmailHtml(data: {
  name: string;
  orderId: string;
  progress: number;
  message: string;
}) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Order Update</title>
      </head>
      <body style="font-family: -apple-system, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #3B82F6;">Order Update</h1>
          
          <p>Hi ${data.name},</p>
          
          <p>Your order has been updated! Here's the latest progress:</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3>Progress: ${data.progress}%</h3>
            <div style="background-color: #e5e5e5; height: 20px; border-radius: 10px; overflow: hidden;">
              <div style="background-color: #3B82F6; height: 100%; width: ${data.progress}%;"></div>
            </div>
          </div>
          
          <p>${data.message}</p>
          
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/orders/${data.orderId}" 
             style="display: inline-block; background-color: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
            View Details
          </a>
        </div>
      </body>
    </html>
  `;
}

export function getOrderCompletedEmailHtml(data: {
  name: string;
  orderId: string;
  downloadUrl?: string;
}) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Order Completed</title>
      </head>
      <body style="font-family: -apple-system, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #10b981;">🎉 Order Completed!</h1>
          
          <p>Hi ${data.name},</p>
          
          <p>Great news! Your order #${data.orderId} has been completed.</p>
          
          ${data.downloadUrl ? `
            <a href="${data.downloadUrl}" 
               style="display: inline-block; background-color: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
              Download Files
            </a>
          ` : ''}
          
          <p>We'd love to hear your feedback! Would you like to leave a testimonial?</p>
          
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" 
             style="display: inline-block; background-color: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
            Leave Feedback
          </a>
          
          <p>Thank you for choosing my services!</p>
        </div>
      </body>
    </html>
  `;
}

export function getEmailPlainText(template: string): string {
  // Simple HTML to plain text conversion
  return template
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}


