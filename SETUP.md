# Portfolio Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the `env.example` file and create `.env.local`:

```bash
cp env.example .env.local
```

Then fill in all the required API keys and credentials.

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your portfolio.

## Required Services Setup

### MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password
7. Add to `.env.local` as `MONGODB_URI`

### Clerk Authentication

1. Go to [Clerk](https://clerk.com)
2. Create an account
3. Create a new application
4. Copy your publishable key and secret key
5. Add to `.env.local`:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`

### Stripe Payments

1. Go to [Stripe](https://stripe.com)
2. Create an account
3. Get your API keys from the dashboard
4. Add to `.env.local`:
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`

### Cloudinary

1. Go to [Cloudinary](https://cloudinary.com)
2. Create a free account
3. Get your cloud name, API key, and secret
4. Add to `.env.local`:
   - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
   - `NEXT_PUBLIC_CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

### Resend Emails

1. Go to [Resend](https://resend.com)
2. Create an account
3. Get your API key
4. Add to `.env.local` as `RESEND_API_KEY`

### Google Gemini AI

1. Go to [Google AI Studio](https://ai.google.dev)
2. Create an API key
3. Add to `.env.local` as `GOOGLE_GEMINI_API_KEY`

## Project Structure

```
pfolio/
├── src/
│   ├── app/                      # Next.js 14 App Router
│   │   ├── (admin)/             # Protected admin routes
│   │   │   └── dashboard/       # Admin dashboard
│   │   ├── (root)/              # Public pages
│   │   │   ├── about/           # About page
│   │   │   └── contact/         # Contact page
│   │   ├── api/                 # API routes
│   │   │   ├── health/          # Health check endpoint
│   │   │   └── projects/        # Projects API
│   │   ├── sign-in/             # Clerk sign-in
│   │   ├── sign-up/             # Clerk sign-up
│   │   ├── layout.tsx           # Root layout
│   │   └── globals.css          # Global styles
│   ├── components/              # React components
│   │   ├── 3d/                 # Three.js components
│   │   ├── animations/         # Framer Motion wrappers
│   │   ├── providers/          # Context providers
│   │   └── ui/                 # shadcn/ui components
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Utilities and helpers
│   │   ├── db/                # Database connection
│   │   ├── models/            # Mongoose models
│   │   └── utils/             # Helper functions
│   └── types/                  # TypeScript types
├── public/                     # Static assets
├── .env.local                  # Environment variables (create this)
├── env.example                 # Environment template
└── package.json               # Dependencies
```

## Features Included

✅ **Authentication** - Clerk integration
✅ **Database** - MongoDB with Mongoose
✅ **Payments** - Stripe integration
✅ **Media** - Cloudinary for images/videos
✅ **Email** - Resend for transactional emails
✅ **AI** - Google Gemini integration
✅ **3D Graphics** - Three.js with React Three Fiber
✅ **Animations** - Framer Motion
✅ **Theme** - Dark mode with next-themes
✅ **UI Components** - shadcn/ui

## Next Steps

1. Customize the homepage in `src/app/(root)/page.tsx`
2. Add your projects to the database
3. Configure Clerk authentication routes
4. Set up Stripe webhooks
5. Customize the admin dashboard
6. Add more pages and sections

## Building for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Deploy to Other Platforms

This Next.js app can be deployed to:
- Netlify
- Railway
- AWS
- DigitalOcean
- Any Node.js hosting provider

## Support

If you encounter any issues, check:
1. All environment variables are set
2. Dependencies are installed
3. MongoDB connection is working
4. API keys are valid

For more help, refer to the README.md file.


