# Complete Setup Guide - Database & Authentication

This guide covers the complete setup for the MongoDB schemas and Clerk authentication system.

## 📋 What's Been Created

### Database Models (7 Collections)

All models are in `src/lib/db/models/`:

1. **User.ts** - User accounts with Clerk integration
2. **Project.ts** - Portfolio projects
3. **Service.ts** - Service offerings with Stripe integration
4. **Order.ts** - Client orders and project tracking
5. **Testimonial.ts** - Client testimonials
6. **Message.ts** - User messaging system
7. **Analytics.ts** - Website analytics tracking

### Authentication System

1. **Auth Utilities** (`src/lib/auth/index.ts`)
   - `getCurrentUser()` - Get current authenticated user
   - `checkUserRole()` - Check user role (client/admin)
   - `isAdmin()` - Check if admin
   - `requireAuth()` - Require authentication
   - `requireAdmin()` - Require admin access

2. **Clerk Webhook** (`src/app/api/webhooks/clerk/route.ts`)
   - Syncs users from Clerk to MongoDB
   - Handles user.created, user.updated, user.deleted events

3. **Protected Routes** (`src/middleware.ts`)
   - Public routes: `/`, `/about`, `/contact`, `/projects`, `/services`
   - Authenticated routes: `/dashboard/*`
   - Admin routes: `/admin/*`

4. **Custom Auth Pages**
   - Sign-in: `src/app/sign-in/[[...sign-in]]/page.tsx`
   - Sign-up: `src/app/sign-up/[[...sign-up]]/page.tsx`

## 🚀 Quick Setup

### 1. Environment Variables

Add to `.env.local`:

```bash
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...
```

### 2. Set Up Clerk Webhook

1. Go to [Clerk Dashboard](https://dashboard.clerk.com) > Webhooks
2. Add endpoint: `https://your-domain.com/api/webhooks/clerk`
3. Select events: `user.created`, `user.updated`, `user.deleted`
4. Copy signing secret to `.env.local`

### 3. Create Admin User

After signing up, create an admin in your database:

```bash
npm run dev
```

Then in your MongoDB shell or Atlas UI:

```javascript
db.users.updateOne(
  { email: "your-admin@email.com" },
  { $set: { role: "admin" } }
);
```

Or use the MongoDB Compass or create an API endpoint.

## 📊 Database Schema Details

### User
- **Fields**: name, email, clerkId, role, avatar, phone, company
- **Role**: "client" | "admin"
- **Indexes**: email, clerkId, role

### Project
- **Fields**: title, description, category, technologies[], images[], videos[], liveUrl, githubUrl, featured, order, status
- **Status**: "draft" | "published" | "archived"
- **Indexes**: category, status, featured, order

### Service
- **Fields**: title, description, price, features[], duration, category, icon, popular, stripeProductId, stripePriceId
- **Indexes**: category, popular, stripeProductId

### Order
- **Fields**: userId, serviceId, status, price, stripePaymentId, projectDetails, progress, timeline[], notes
- **Status**: "pending" | "in-progress" | "completed" | "cancelled"
- **Progress**: 0-100
- **Indexes**: userId, status, stripePaymentId

### Testimonial
- **Fields**: userId, name, company, position, content, rating (1-5), avatar, projectId, approved, featured
- **Indexes**: approved, featured, rating

### Message
- **Fields**: fromUserId, toUserId, content, orderId, read, type
- **Type**: "text" | "system" | "notification"
- **Indexes**: fromUserId, toUserId, read, orderId

### Analytics
- **Fields**: userId, event, page, metadata, timestamp
- **Indexes**: event, page, timestamp, userId

## 🔐 Authentication Flow

1. User signs up/in → Clerk creates session
2. Webhook fires → User created in MongoDB
3. User redirected to `/dashboard`
4. Middleware checks auth on protected routes

## 🛡️ Route Protection

### Public Routes
```typescript
/, /about, /contact, /projects, /services
```

### Authenticated Routes
```typescript
/dashboard/* - Requires auth
```

### Admin Routes
```typescript
/admin/* - Requires auth + admin role
```

## 💻 Usage Examples

### Get Current User (Server)
```typescript
import { getCurrentUser } from "@/lib/auth";

const user = await getCurrentUser();
```

### Check Role
```typescript
import { checkUserRole } from "@/lib/auth";

const role = await checkUserRole();
if (role === "admin") {
  // Show admin features
}
```

### Require Auth
```typescript
import { requireAuth } from "@/lib/auth";

const userId = await requireAuth();
```

### Create Project
```typescript
import Project from "@/lib/db/models/Project";
import dbConnect from "@/lib/db/mongodb";

await dbConnect();
const project = await Project.create({
  title: "My Project",
  description: "Description",
  category: "Web Development",
  technologies: ["Next.js", "TypeScript"],
  featured: true,
  status: "published",
});
```

### Query Projects
```typescript
import Project from "@/lib/db/models/Project";

const projects = await Project.find({ 
  status: "published",
  featured: true 
}).sort({ order: 1 });
```

### Get User Orders
```typescript
import Order from "@/lib/db/models/Order";

const orders = await Order.find({ 
  userId: user._id,
  status: "completed" 
}).populate("serviceId");
```

## 📁 File Structure

```
src/
├── lib/
│   ├── auth/
│   │   └── index.ts              # Auth utilities
│   ├── db/
│   │   ├── mongodb.ts            # Database connection
│   │   └── models/
│   │       ├── User.ts
│   │       ├── Project.ts
│   │       ├── Service.ts
│   │       ├── Order.ts
│   │       ├── Testimonial.ts
│   │       ├── Message.ts
│   │       ├── Analytics.ts
│   │       └── index.ts           # Exports
│
├── app/
│   ├── api/
│   │   ├── webhooks/
│   │   │   └── clerk/route.ts    # Clerk webhook handler
│   │   └── user/
│   │       └── role/route.ts      # User role API
│   ├── (admin)/
│   │   ├── layout.tsx             # Admin layout (auth check)
│   │   └── admin/page.tsx         # Admin panel
│   ├── sign-in/
│   │   └── [[...sign-in]]/page.tsx
│   └── sign-up/
│       └── [[...sign-up]]/page.tsx
│
├── components/
│   └── auth/
│       └── UserMenu.tsx           # User menu component
│
└── middleware.ts                  # Route protection
```

## ✅ Testing

### Test Authentication
1. Visit `http://localhost:3000/sign-up`
2. Create an account
3. Check MongoDB - user should be created
4. Visit `/dashboard` - should see dashboard
5. Visit `/admin` - should redirect if not admin

### Test Database
```bash
# Connect to MongoDB
mongosh "your-mongodb-uri"

# Query users
use your-database
db.users.find()

# Create admin
db.users.updateOne(
  { email: "test@example.com" },
  { $set: { role: "admin" } }
)
```

## 🔍 Troubleshooting

### Webhook not working
1. Check `CLERK_WEBHOOK_SECRET` in `.env.local`
2. Verify webhook URL in Clerk Dashboard
3. Check webhook logs in Clerk
4. Ensure MongoDB connection is working

### User not found in database
1. Check webhook is configured
2. Verify webhook events are selected
3. Check Clerk logs for errors
4. Manually create user if needed

### 403 Forbidden on admin routes
1. Check user role in database is "admin"
2. Verify middleware is checking role
3. Clear cookies and sign in again

## 📚 Documentation

- **DATABASE_SETUP.md** - Complete database setup guide
- **CLERK_SETUP.md** - Complete Clerk setup guide
- **env.example** - All environment variables

## 🎯 Next Steps

1. ✅ Set up MongoDB Atlas
2. ✅ Configure Clerk webhook
3. ✅ Create admin user
4. ✅ Test authentication flow
5. ✅ Add seed data for projects/services
6. ✅ Create admin CRUD pages
7. ✅ Implement file uploads (Cloudinary)
8. ✅ Add Stripe integration

## 🚀 Deploy Checklist

Before deploying to production:

- [ ] Set up production MongoDB cluster
- [ ] Configure Clerk production app
- [ ] Add production webhook URL
- [ ] Set all production environment variables
- [ ] Create admin user in production database
- [ ] Test all authentication flows
- [ ] Verify database sync is working
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Configure analytics

---

**Built by Shahid Mehmood**
*Complete database and authentication system ready for production use*


