# Integration Setup Guide

## 🎉 What's Been Implemented

### 1. Stripe Payment Integration ✅
- ✅ Stripe utility functions
- ✅ Webhook handler for payment events
- ✅ Customer creation and management
- ✅ Checkout session creation
- ✅ Refund functionality
- ✅ Product and price sync

### 2. Cloudinary File Upload ✅
- ✅ Image upload functionality
- ✅ Video upload functionality
- ✅ Drag-and-drop uploader component
- ✅ Image preview and management
- ✅ Automatic optimization
- ✅ Thumbnail generation
- ✅ Upload progress tracking

### 3. Resend Email Integration ✅
- ✅ Welcome email template
- ✅ Order confirmation email
- ✅ Order status update email
- ✅ Order completed email
- ✅ Message notification email
- ✅ Contact form submission email
- ✅ HTML email templates
- ✅ Plain text alternatives

## 📁 File Structure

```
src/
├── lib/
│   ├── stripe/
│   │   └── index.ts                    # Stripe utilities
│   ├── cloudinary/
│   │   └── index.ts                    # Cloudinary utilities
│   └── email/
│       ├── templates.ts                # Email templates
│       └── sender.ts                   # Email sender functions
│
├── app/
│   └── api/
│       ├── webhooks/
│       │   └── stripe/route.ts         # Stripe webhook handler
│       ├── upload/
│       │   ├── image/route.ts          # Image upload API
│       │   └── video/route.ts         # Video upload API
│
└── components/
    └── upload/
        └── ImageUploader.tsx           # Image upload component
```

## 🔧 Environment Variables

Add these to your `.env.local`:

```bash
# Stripe
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
NEXT_PUBLIC_CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Resend
RESEND_API_KEY=re_...
```

## 🚀 Stripe Setup

### 1. Create Stripe Account
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Get your API keys (Test mode for development)
3. Add keys to `.env.local`

### 2. Configure Webhook
1. Go to Stripe Dashboard > Developers > Webhooks
2. Add endpoint: `https://your-domain.com/api/webhooks/stripe`
3. Select events to listen to:
   - `checkout.session.completed`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
4. Copy webhook signing secret to `.env.local`

### 3. Local Development
For local webhook testing, use Stripe CLI:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## 📁 Cloudinary Setup

### 1. Create Cloudinary Account
1. Go to [Cloudinary](https://cloudinary.com)
2. Create free account
3. Get credentials from dashboard

### 2. Configure Upload Presets
1. Go to Settings > Upload
2. Create upload preset named "portfolio"
3. Set folder: "portfolio"
4. Enable auto format conversion
5. Enable auto quality

### 3. Usage
```typescript
import { uploadImage } from "@/lib/cloudinary";

const result = await uploadImage(file, "portfolio");
console.log(result.secure_url);
```

## 📧 Resend Setup

### 1. Create Resend Account
1. Go to [Resend](https://resend.com)
2. Create account
3. Get API key

### 2. Verify Domain (Optional)
1. Add your domain in Resend dashboard
2. Add DNS records
3. Verify domain

### 3. Usage
```typescript
import { sendWelcomeEmail } from "@/lib/email/sender";

await sendWelcomeEmail("user@example.com", "John Doe");
```

## 📝 Usage Examples

### Stripe Checkout

```typescript
import { createCheckoutSession } from "@/lib/stripe";

const url = await createCheckoutSession({
  serviceId: "service-id",
  serviceName: "Website Development",
  amount: 2500,
  customerId: "customer-id",
  successUrl: "https://your-domain.com/checkout/success",
  cancelUrl: "https://your-domain.com/checkout/cancel",
  metadata: {
    projectTitle: "My Project",
  },
});

window.location.href = url;
```

### Upload Image

```typescript
import ImageUploader from "@/components/upload/ImageUploader";

function MyComponent() {
  const handleImages = (urls: string[]) => {
    console.log("Uploaded images:", urls);
  };

  return (
    <ImageUploader
      maxFiles={5}
      onUploadComplete={handleImages}
    />
  );
}
```

### Send Email

```typescript
import {
  sendOrderConfirmationEmail,
  sendOrderStatusUpdateEmail,
} from "@/lib/email/sender";

// Order confirmation
await sendOrderConfirmationEmail({
  to: "client@example.com",
  name: "John Doe",
  orderId: "123",
  serviceName: "Website Development",
  amount: 2500,
});

// Status update
await sendOrderStatusUpdateEmail({
  to: "client@example.com",
  name: "John Doe",
  orderId: "123",
  progress: 75,
  message: "Your website is coming along great!",
});
```

## 🎨 Features

### Stripe Features
- ✅ Secure payment processing
- ✅ Webhook verification
- ✅ Customer management
- ✅ Refund handling
- ✅ Test mode support
- ✅ Metadata support

### Cloudinary Features
- ✅ Image optimization
- ✅ Video upload with thumbnails
- ✅ Automatic format conversion
- ✅ CDN delivery
- ✅ Responsive images
- ✅ Secure uploads

### Email Features
- ✅ HTML email templates
- ✅ Plain text alternatives
- ✅ Responsive design
- ✅ Brand colors
- ✅ Clear CTAs
- ✅ Error handling

## 🔐 Security

### Stripe
- ✅ Webhook signature verification
- ✅ Secure API keys
- ✅ PCI compliance (Stripe handles)

### Cloudinary
- ✅ Signed uploads
- ✅ Access restrictions
- ✅ Secure URLs

### Resend
- ✅ API key security
- ✅ Domain verification
- ✅ Rate limiting

## 📊 Webhook Events Handled

1. **checkout.session.completed** - Create order in database
2. **payment_intent.succeeded** - Update order status
3. **payment_intent.payment_failed** - Notify user

## 🧪 Testing

### Test Stripe Payments
1. Use test cards from Stripe
2. Test successful payment
3. Test failed payment
4. Verify webhooks fire correctly

### Test Cloudinary
1. Upload test images
2. Verify optimization
3. Check CDN delivery
4. Test video uploads

### Test Emails
1. Use Resend dashboard for testing
2. Send test emails
3. Check templates
4. Verify responsiveness

## 📚 Additional Documentation

- **Stripe Docs**: https://stripe.com/docs
- **Cloudinary Docs**: https://cloudinary.com/documentation
- **Resend Docs**: https://resend.com/docs

---

**Status**: ✅ All Integrations Complete
**Next**: Implement UI components using these integrations


