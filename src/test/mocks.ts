import { vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

export const mockUser = {
  id: "user_123",
  name: "Test User",
  email: "test@example.com",
  role: "client",
  clerkId: "clerk_123",
};

export const mockOrder = {
  _id: "order_123",
  userId: "user_123",
  serviceId: "service_123",
  status: "pending",
  price: 1000,
  progress: 0,
  projectDetails: {
    title: "Test Project",
    requirements: "Test requirements",
  },
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const mockService = {
  _id: "service_123",
  title: "Web Development",
  description: "Professional web development services",
  price: 1000,
  category: "Web",
  features: ["Responsive Design", "SEO Optimized"],
  duration: "2-4 weeks",
};


