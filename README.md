# Shahid Mehmood Portfolio

A modern, full-stack portfolio website built with Next.js 14, featuring AI integration, payment processing, and stunning 3D animations.

## 🚀 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful and accessible component library
- **Framer Motion** - Smooth animations and transitions
- **React Three Fiber** - 3D graphics and effects

### Backend & Services
- **MongoDB** - NoSQL database with Mongoose ODM
- **Clerk** - Authentication and user management
- **Stripe** - Payment processing
- **Cloudinary** - Cloud-based media management
- **Resend** - Transactional email service
- **Google Gemini AI** - AI-powered features

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18.x or higher
- npm, yarn, or pnpm
- Git

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd pfolio
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Variables

Copy the `env.example` file to `.env.local`:

```bash
cp env.example .env.local
```

Fill in all the required environment variables in `.env.local`. You'll need to create accounts for the following services:

#### Required Services:

1. **MongoDB Atlas** - [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Get your connection string

2. **Clerk** - [https://clerk.com](https://clerk.com)
   - Create an account
   - Get your API keys

3. **Stripe** - [https://stripe.com](https://stripe.com)
   - Create an account
   - Get your API keys

4. **Cloudinary** - [https://cloudinary.com](https://cloudinary.com)
   - Create a free account
   - Get your cloud name, API key, and secret

5. **Resend** - [https://resend.com](https://resend.com)
   - Create an account
   - Get your API key

6. **Google Gemini AI** - [https://ai.google.dev](https://ai.google.dev)
   - Get your API key

### 4. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
pfolio/
├── src/
│   ├── app/
│   │   ├── (admin)/          # Protected admin routes
│   │   │   └── dashboard/
│   │   ├── (root)/           # Public pages
│   │   ├── api/              # API routes
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   ├── components/
│   │   ├── 3d/              # Three.js components
│   │   ├── animations/      # Framer Motion wrappers
│   │   └── ui/              # shadcn/ui components
│   ├── hooks/               # Custom React hooks
│   ├── lib/
│   │   ├── db/             # Database utilities
│   │   └── utils/          # Helper functions
│   └── types/              # TypeScript types
├── public/                  # Static assets
├── .env.local              # Environment variables (not in git)
├── env.example             # Environment variables template
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🎨 Features

### Current Features
- ✅ Authentication with Clerk
- ✅ Admin dashboard
- ✅ MongoDB integration
- ✅ Stripe payment processing
- ✅ Cloudinary media management
- ✅ Email service with Resend
- ✅ AI integration with Gemini
- ✅ 3D components with Three.js
- ✅ Smooth animations with Framer Motion
- ✅ Dark mode support
- ✅ Responsive design

### Planned Features
- 📝 Blog functionality
- 💼 Project showcase
- 📧 Contact form
- 🎯 SEO optimization
- 📊 Analytics integration

## 🧪 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add your environment variables
4. Deploy!

### Other Platforms

This project can be deployed to any platform that supports Next.js:
- Netlify
- AWS
- DigitalOcean
- Railway

## 📝 Environment Variables Reference

All environment variables are documented in `env.example`. Make sure to set:

- `MONGODB_URI` - MongoDB connection string
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - Clerk publishable key
- `CLERK_SECRET_KEY` - Clerk secret key
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key
- `STRIPE_SECRET_KEY` - Stripe secret key
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_SECRET` - Cloudinary API secret
- `RESEND_API_KEY` - Resend API key
- `GOOGLE_GEMINI_API_KEY` - Gemini API key

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📚 Additional Documentation

- **SETUP.md** - Detailed setup instructions
- **PROJECT_OVERVIEW.md** - Complete project structure overview
- **DATABASE_SETUP.md** - MongoDB schemas and models guide
- **CLERK_SETUP.md** - Clerk authentication setup guide
- **COMPLETE_SETUP_GUIDE.md** - Complete database & authentication setup

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Shahid Mehmood**
- Portfolio: [Your Portfolio URL]
- Email: [Your Email]
- LinkedIn: [Your LinkedIn]
- GitHub: [Your GitHub]

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [Clerk](https://clerk.com/) - Authentication
- [Stripe](https://stripe.com/) - Payment processing
- [Cloudinary](https://cloudinary.com/) - Media management
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - 3D graphics

---

Built with ❤️ by Shahid Mehmood

