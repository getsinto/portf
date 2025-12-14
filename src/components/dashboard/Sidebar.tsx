"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ShoppingBag,
  MessageSquare,
  User,
  CreditCard,
  Home,
} from "lucide-react";

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
}

const clientNavItems: NavItem[] = [
  { title: "Overview", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { title: "My Orders", href: "/dashboard/orders", icon: <ShoppingBag className="w-5 h-5" /> },
  { title: "Messages", href: "/dashboard/messages", icon: <MessageSquare className="w-5 h-5" /> },
  { title: "Payments", href: "/dashboard/payments", icon: <CreditCard className="w-5 h-5" /> },
  { title: "Profile", href: "/dashboard/profile", icon: <User className="w-5 h-5" /> },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen border-r bg-card">
      <div className="flex flex-col h-full">
        <div className="p-6 border-b">
          <Link href="/" className="flex items-center gap-2">
            <Home className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">Portfolio</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {clientNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-2 rounded-lg transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {item.icon}
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

