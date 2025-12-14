import mongoose, { Schema, Document } from "mongoose";

export interface IMessage extends Document {
  fromUserId: mongoose.Types.ObjectId;
  toUserId?: mongoose.Types.ObjectId;
  content: string;
  orderId?: mongoose.Types.ObjectId;
  read: boolean;
  type: "text" | "system" | "notification";
  createdAt: Date;
  updatedAt: Date;
}

const messageSchema = new Schema<IMessage>(
  {
    fromUserId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    toUserId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    content: {
      type: String,
      required: true,
    },
    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
    read: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      enum: ["text", "system", "notification"],
      default: "text",
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient queries
messageSchema.index({ fromUserId: 1, createdAt: -1 });
messageSchema.index({ toUserId: 1, read: 1 });
messageSchema.index({ orderId: 1 });

export default mongoose.models.Message || mongoose.model<IMessage>("Message", messageSchema);


