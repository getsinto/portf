import mongoose, { Schema, Document } from "mongoose";

export interface IAnalytics extends Document {
  userId?: mongoose.Types.ObjectId;
  event: string;
  page: string;
  metadata?: Record<string, any>;
  timestamp: Date;
  createdAt: Date;
}

const analyticsSchema = new Schema<IAnalytics>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    event: {
      type: String,
      required: true,
      index: true,
    },
    page: {
      type: String,
      required: true,
      index: true,
    },
    metadata: {
      type: Schema.Types.Mixed,
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for analytics queries
analyticsSchema.index({ event: 1, timestamp: -1 });
analyticsSchema.index({ page: 1, timestamp: -1 });
analyticsSchema.index({ userId: 1, timestamp: -1 });

export default mongoose.models.Analytics || mongoose.model<IAnalytics>("Analytics", analyticsSchema);


