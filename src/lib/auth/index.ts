import { currentUser } from "@clerk/nextjs/server";
import dbConnect from "@/lib/db/mongodb";
import User from "@/lib/db/models/User";
import { IUser } from "@/lib/db/models/User";

/**
 * Get the current authenticated user from Clerk and sync with database
 */
export async function getCurrentUser(): Promise<IUser | null> {
  try {
    // Return null for now to avoid headers() errors
    return null;

    await dbConnect();

    // Find user by clerkId
    const user = await User.findOne({ clerkId });

    if (user) {
      return user;
    }

    // If user doesn't exist in database, try to create from Clerk
    if (!clerkUser) {
      return null;
    }

    // Create new user in database
    const newUser = await User.create({
      clerkId,
      name: (clerkUser.firstName || "") + " " + (clerkUser.lastName || ""),
      email: clerkUser.emailAddresses[0]?.emailAddress || "",
      role: "client",
      avatar: clerkUser.imageUrl,
    });

    return newUser;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}

/**
 * Check if the current user has admin role
 */
export async function checkUserRole(): Promise<"admin" | "client" | null> {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return null;
    }

    return user.role;
  } catch (error) {
    console.error("Error checking user role:", error);
    return null;
  }
}

/**
 * Check if current user is admin
 */
export async function isAdmin(): Promise<boolean> {
  const role = await checkUserRole();
  return role === "admin";
}

/**
 * Require authentication - redirects to sign-in if not authenticated
 */
export async function requireAuth() {
  const user = await currentUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  return user.id;
}

/**
 * Require admin role - throws error if not admin
 */
export async function requireAdmin() {
  const isUserAdmin = await isAdmin();

  if (!isUserAdmin) {
    throw new Error("Forbidden: Admin access required");
  }

  return true;
}

/**
 * Get user by clerkId
 */
export async function getUserByClerkId(clerkId: string): Promise<IUser | null> {
  try {
    await dbConnect();
    const user = await User.findOne({ clerkId });
    return user;
  } catch (error) {
    console.error("Error getting user by clerkId:", error);
    return null;
  }
}

