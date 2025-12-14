import mongoose, { Schema, Document } from "mongoose";

export interface ITestimonial extends Document {
  userId?: mongoose.Types.ObjectId;
  name: string;
  company?: string;
  position?: string;
  content: string;
  rating: number;
  avatar?: string;
  projectId?: mongoose.Types.ObjectId;
  approved: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const testimonialSchema = new Schema<ITestimonial>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    company: {
      type: String,
      trim: true,
    },
    position: {
      type: String,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    avatar: {
      type: String,
    },
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
    },
    approved: {
      type: Boolean,
      default: false,
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
testimonialSchema.index({ approved: 1, featured: 1 });
testimonialSchema.index({ rating: -1 });

export default mongoose.models.Testimonial || mongoose.model<ITestimonial>("Testimonial", testimonialSchema);


