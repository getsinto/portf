import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  clerkId: string;
  role: "client" | "admin";
  avatar?: string;
  phone?: string;
  company?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    clerkId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    role: {
      type: String,
      enum: ["client", "admin"],
      default: "client",
      index: true,
    },
    avatar: {
      type: String,
    },
    phone: {
      type: String,
      trim: true,
    },
    company: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for frequently queried fields
userSchema.index({ email: 1, clerkId: 1 });
userSchema.index({ role: 1 });

export default mongoose.models.User || mongoose.model<IUser>("User", userSchema);


