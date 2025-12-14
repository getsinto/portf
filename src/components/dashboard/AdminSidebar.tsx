"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ShoppingBag,
  FolderKanban,
  Briefcase,
  Users,
  MessageSquare,
  Star,
  BarChart3,
  Settings,
  Home,
} from "lucide-react";

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
}

const adminNavItems: NavItem[] = [
  { title: "Overview", href: "/admin", icon: <LayoutDashboard className="w-5 h-5" /> },
  { title: "Orders", href: "/admin/orders", icon: <ShoppingBag className="w-5 h-5" /> },
  { title: "Projects", href: "/admin/projects", icon: <FolderKanban className="w-5 h-5" /> },
  { title: "Services", href: "/admin/services", icon: <Briefcase className="w-5 h-5" /> },
  { title: "Clients", href: "/admin/clients", icon: <Users className="w-5 h-5" /> },
  { title: "Messages", href: "/admin/messages", icon: <MessageSquare className="w-5 h-5" /> },
  { title: "Testimonials", href: "/admin/testimonials", icon: <Star className="w-5 h-5" /> },
  { title: "Analytics", href: "/admin/analytics", icon: <BarChart3 className="w-5 h-5" /> },
  { title: "Settings", href: "/admin/settings", icon: <Settings className="w-5 h-5" /> },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen border-r bg-card">
      <div className="flex flex-col h-full">
        <div className="p-6 border-b">
          <Link href="/" className="flex items-center gap-2">
            <Home className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">Admin Portal</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {adminNavItems.map((item) => {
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


