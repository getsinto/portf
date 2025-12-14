# Database Setup Guide

## Overview

This portfolio uses MongoDB with Mongoose for data management. The database includes 7 main collections:

1. **User** - User accounts and authentication
2. **Project** - Portfolio projects
3. **Service** - Service offerings
4. **Order** - Client orders
5. **Testimonial** - Client testimonials
6. **Message** - Messages between users
7. **Analytics** - Website analytics data

## Schema Structure

### User Schema
```typescript
{
  name: string;
  email: string;
  clerkId: string;        // Unique Clerk ID
  role: "client" | "admin";
  avatar?: string;
  phone?: string;
  company?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

**Indexes:**
- `email` and `clerkId` - For fast authentication lookups
- `role` - For admin role filtering

### Project Schema
```typescript
{
  title: string;
  description: string;
  category: string;
  technologies: string[];
  images: string[];
  videos: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  order: number;
  status: "draft" | "published" | "archived";
  createdAt: Date;
  updatedAt: Date;
}
```

**Indexes:**
- `status`, `featured`, `order` - For sorting and filtering
- `category` and `status` - For category pages

### Service Schema
```typescript
{
  title: string;
  description: string;
  price: number;
  features: string[];
  duration: string;
  category: string;
  icon: string;
  popular: boolean;
  stripeProductId?: string;
  stripePriceId?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

**Indexes:**
- `category` and `popular` - For service listings
- `stripeProductId` - For Stripe integration

### Order Schema
```typescript
{
  userId: ObjectId;      // Reference to User
  serviceId: ObjectId;   // Reference to Service
  status: "pending" | "in-progress" | "completed" | "cancelled";
  price: number;
  stripePaymentId?: string;
  projectDetails: {
    title: string;
    requirements: string;
    deadline?: Date;
  };
  progress: number;      // 0-100
  timeline: Array<{status, date, note?}>;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}
```

**Indexes:**
- `userId` and `status` - For user orders
- `status` and `createdAt` - For admin views
- `stripePaymentId` - For payment verification

### Testimonial Schema
```typescript
{
  userId?: ObjectId;      // Reference to User
  name: string;
  company?: string;
  position?: string;
  content: string;
  rating: number;        // 1-5
  avatar?: string;
  projectId?: ObjectId;   // Reference to Project
  approved: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

**Indexes:**
- `approved` and `featured` - For public display
- `rating` - For sorting by rating

### Message Schema
```typescript
{
  fromUserId: ObjectId;   // Reference to User
  toUserId?: ObjectId;    // Reference to User
  content: string;
  orderId?: ObjectId;     // Reference to Order
  read: boolean;
  type: "text" | "system" | "notification";
  createdAt: Date;
  updatedAt: Date;
}
```

**Indexes:**
- `fromUserId` and `createdAt` - For user messages
- `toUserId` and `read` - For inbox queries
- `orderId` - For order-related messages

### Analytics Schema
```typescript
{
  userId?: ObjectId;      // Reference to User
  event: string;         // e.g., "page_view", "button_click"
  page: string;
  metadata?: object;
  timestamp: Date;
  createdAt: Date;
}
```

**Indexes:**
- `event` and `timestamp` - For event analytics
- `page` and `timestamp` - For page analytics
- `userId` and `timestamp` - For user analytics

## Database Connection

The connection is handled in `src/lib/db/mongodb.ts` with connection pooling to prevent multiple connections in development.

```typescript
import dbConnect from "@/lib/db/mongodb";

// In API routes or server components
await dbConnect();
```

## Environment Variables

Add to `.env.local`:

```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority
```

Get your connection string from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).

## Usage Examples

### Creating a Project

```typescript
import Project from "@/lib/db/models/Project";
import dbConnect from "@/lib/db/mongodb";

await dbConnect();
const project = await Project.create({
  title: "My Project",
  description: "Project description",
  category: "Web Development",
  technologies: ["Next.js", "TypeScript"],
  featured: true,
  status: "published",
});
```

### Querying Orders

```typescript
import Order from "@/lib/db/models/Order";
import dbConnect from "@/lib/db/mongodb";

await dbConnect();
const orders = await Order.find({ userId, status: "completed" })
  .populate("serviceId");
```

### Updating User Role

```typescript
import User from "@/lib/db/models/User";
import dbConnect from "@/lib/db/mongodb";

await dbConnect();
await User.findOneAndUpdate(
  { clerkId },
  { role: "admin" }
);
```

## Best Practices

1. **Always await dbConnect()** before querying
2. **Use indexes** for frequently queried fields
3. **Use virtual fields** for computed data
4. **Validate data** at the schema level
5. **Use TypeScript types** for type safety
6. **Populate references** when needed
7. **Use transactions** for complex operations

## Indexes for Performance

All collections include indexes on frequently queried fields:
- User lookups by `email` and `clerkId`
- Project filtering by `status`, `featured`, `category`
- Order queries by `userId`, `status`, `stripePaymentId`
- Message queries by `userId` and `read` status
- Analytics queries by `event`, `page`, and `timestamp`

## Testing

Use MongoDB Compass or MongoDB Atlas UI to test your queries and verify indexes.

## Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Guide](https://mongoosejs.com/docs/guide.html)
- [Atlas Database](https://www.mongodb.com/cloud/atlas)


