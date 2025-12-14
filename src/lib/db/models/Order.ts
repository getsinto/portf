import mongoose, { Schema, Document } from "mongoose";

export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;
  serviceId: mongoose.Types.ObjectId;
  status: "pending" | "in-progress" | "completed" | "cancelled";
  price: number;
  stripePaymentId?: string;
  projectDetails: {
    title: string;
    requirements: string;
    deadline?: Date;
  };
  progress: number;
  timeline: Array<{
    status: string;
    date: Date;
    note?: string;
  }>;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    serviceId: {
      type: Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed", "cancelled"],
      default: "pending",
      index: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    stripePaymentId: {
      type: String,
    },
    projectDetails: {
      title: {
        type: String,
        required: true,
      },
      requirements: {
        type: String,
        required: true,
      },
      deadline: {
        type: Date,
      },
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    timeline: [
      {
        status: String,
        date: Date,
        note: String,
      },
    ],
    notes: {
      type: String,
    },
    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for formatted date
orderSchema.virtual("formattedCreatedAt").get(function () {
  return this.createdAt.toLocaleDateString();
});

// Indexes for efficient queries
orderSchema.index({ userId: 1, status: 1 });
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ stripePaymentId: 1 });

// Ensure virtual fields are serialized
orderSchema.set("toJSON", { virtuals: true });

export default mongoose.models.Order || mongoose.model<IOrder>("Order", orderSchema);


