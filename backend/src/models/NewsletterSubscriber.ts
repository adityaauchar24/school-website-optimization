import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const newsletterSchema = new Schema(
  {
    email:     { type: String, required: true, lowercase: true, trim: true, unique: true },
    confirmed: { type: Boolean, default: false },
    token:     { type: String, required: true, unique: true },
    ipHash:    { type: String, default: null },
  },
  { timestamps: true }
);

export type NewsletterDoc = InferSchemaType<typeof newsletterSchema>;
export const NewsletterSubscriber = mongoose.model('NewsletterSubscriber', newsletterSchema);