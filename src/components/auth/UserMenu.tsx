"use client";

import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function UserMenu() {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState<"client" | "admin" | null>(null);

  useEffect(() => {
    // Fetch user role from API
    fetch("/api/user/role")
      .then((res) => res.json())
      .then((data) => setUserRole(data.role))
      .catch(() => setUserRole(null));
  }, []);

  const isAdmin = userRole === "admin";
  const isDashboard = pathname?.startsWith("/dashboard");
  const isAdminPage = pathname?.startsWith("/admin");

  return (
    <div className="flex items-center gap-4">
      {!isDashboard && (
        <Button asChild variant="outline" size="sm">
          <Link href="/dashboard">Dashboard</Link>
        </Button>
      )}

      {isAdmin && !isAdminPage && (
        <Button asChild size="sm">
          <Link href="/admin">Admin Panel</Link>
        </Button>
      )}

      <UserButton
        afterSignOutUrl="/"
        appearance={{
          elements: {
            avatarBox: "w-10 h-10",
          },
        }}
      />
    </div>
  );
}


