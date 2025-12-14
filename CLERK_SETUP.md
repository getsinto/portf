# Clerk Authentication Setup Guide

## Overview

This portfolio uses Clerk for authentication with MongoDB user sync. Clerk handles sign-up, sign-in, sessions, and user management.

## Features

- ✅ Email/Password authentication
- OAuth providers (Google, GitHub, etc.)
- User session management
- Webhook sync to MongoDB
- Role-based access control
- Protected routes

## Setup Instructions

### 1. Create Clerk Application

1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Create a new application
3. Choose "Next.js" as your framework
4. Copy your API keys

### 2. Add Environment Variables

Add to `.env.local`:

```bash
# Clerk Keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Clerk Webhook Secret (get from webhook setup)
CLERK_WEBHOOK_SECRET=whsec_...

# Redirect URLs (already configured)
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

### 3. Set Up Webhook

Clerk webhooks sync users to your MongoDB database.

#### Step 1: Get Webhook Endpoint
Your webhook URL will be:
```
https://your-domain.com/api/webhooks/clerk
```
(Or `http://localhost:3000/api/webhooks/clerk` for local development)

#### Step 2: Configure in Clerk Dashboard

1. Go to Clerk Dashboard > Webhooks
2. Click "Add Endpoint"
3. Enter your webhook URL
4. Select events:
   - `user.created`
   - `user.updated`
   - `user.deleted`
5. Copy the signing secret (starts with `whsec_`)
6. Add to `.env.local` as `CLERK_WEBHOOK_SECRET`

#### Step 3: For Local Development

Use [ngrok](https://ngrok.com) or similar to expose local server:

```bash
ngrok http 3000
```

Then use the ngrok URL in Clerk webhook configuration.

### 4. Configure OAuth Providers (Optional)

In Clerk Dashboard:
1. Go to "User & Authentication" > "Social Connections"
2. Enable providers you want (Google, GitHub, etc.)
3. Configure client IDs and secrets
4. Users can sign in with OAuth

## How It Works

### Authentication Flow

1. User signs up/signs in via Clerk
2. Clerk stores user session
3. Webhook fires → User created in MongoDB
4. User redirected to `/dashboard`

### Role Management

Users have a `role` field in the database:
- `client` - Regular users (default)
- `admin` - Admin access

To make a user admin:
```typescript
import User from "@/lib/db/models/User";
await User.findOneAndUpdate(
  { email: "admin@example.com" },
  { role: "admin" }
);
```

## API Routes

### Auth Utilities (`src/lib/auth/index.ts`)

```typescript
// Get current user
const user = await getCurrentUser();

// Check user role
const role = await checkUserRole();

// Check if admin
const isAdmin = await isAdmin();

// Require authentication
const userId = await requireAuth();

// Require admin access
await requireAdmin();
```

### Middleware Protection

Routes are protected in `src/middleware.ts`:

- **Public**: `/`, `/about`, `/contact`, `/projects`, `/services`
- **Authenticated**: `/dashboard/*`
- **Admin Only**: `/admin/*`

### Webhook Handler

`src/app/api/webhooks/clerk/route.ts` handles:
- `user.created` - Creates user in MongoDB
- `user.updated` - Updates user in MongoDB
- `user.deleted` - Deletes user from MongoDB

## Usage in Pages

### Client Component

```typescript
"use client";

import { useUser } from "@clerk/nextjs";

export default function MyComponent() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) return <div>Loading...</div>;

  return <div>Hello {user?.firstName}</div>;
}
```

### Server Component

```typescript
import { auth } from "@clerk/nextjs";
import { getCurrentUser } from "@/lib/auth";

export default async function MyPage() {
  const { userId } = auth();
  const user = await getCurrentUser();

  return <div>Hello {user?.name}</div>;
}
```

### Protected Pages

```typescript
import { auth } from "@clerk/nextjs";
import { redirect } from "next/navigation";

export default async function ProtectedPage() {
  const { userId } = auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return <div>Protected Content</div>;
}
```

## Custom Sign-In/Sign-Up Pages

Custom styled pages are at:
- `/sign-in` - `src/app/sign-in/[[...sign-in]]/page.tsx`
- `/sign-up` - `src/app/sign-up/[[...sign-up]]/page.tsx`

Both include:
- Custom styling with Tailwind
- Link to other page
- Gradient background
- Responsive design

## User Button Component

The `UserButton` from Clerk is included in the dashboard header:

```typescript
import { UserButton } from "@clerk/nextjs";

<UserButton afterSignOutUrl="/" />
```

## Testing

### Local Development

1. Start dev server: `npm run dev`
2. Visit `http://localhost:3000/sign-up`
3. Create an account
4. Check MongoDB for new user
5. Visit `/dashboard`

### Production

1. Deploy to Vercel
2. Configure webhook with production URL
3. Test authentication flow
4. Verify database sync

## Troubleshooting

### User not syncing to database

1. Check webhook secret in `.env.local`
2. Verify webhook URL is correct in Clerk
3. Check webhook logs in Clerk Dashboard
4. Ensure MongoDB connection is working

### 403 Forbidden errors

1. Check user role in database
2. Verify admin routes have proper protection
3. Check middleware configuration

### Sign-in not working

1. Verify API keys in `.env.local`
2. Check browser console for errors
3. Ensure Clerk application is active
4. Check network tab for failed requests

## Security Best Practices

1. ✅ Never expose secret keys in client code
2. ✅ Use HTTPS in production
3. ✅ Validate webhook signatures
4. ✅ Use environment variables for secrets
5. ✅ Implement rate limiting
6. ✅ Use role-based access control
7. ✅ Sanitize user inputs

## Resources

- [Clerk Documentation](https://clerk.com/docs)
- [Next.js Auth Guide](https://clerk.com/docs/quickstarts/nextjs)
- [Webhook Documentation](https://clerk.com/docs/integrations/webhooks)
- [User Management](https://clerk.com/docs/authentication/user-management)

## Environment Variables Required

```bash
# Required for authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Required for webhook sync
CLERK_WEBHOOK_SECRET=whsec_...

# Optional: Custom redirect URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

## Next Steps

1. ✅ Set up Clerk account
2. ✅ Configure webhook
3. ✅ Test authentication
4. ✅ Create admin user
5. ✅ Customize sign-in/sign-up pages
6. ✅ Add OAuth providers (optional)
7. ✅ Deploy and configure production webhook


