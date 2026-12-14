import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const enquirySchema = new Schema(
  {
    parentName:    { type: String, required: true, trim: true, maxlength: 100 },
    email:         { type: String, required: true, lowercase: true, trim: true, index: true },
    phoneHash:     { type: String, required: true },
    phoneLast4:    { type: String, required: true },
    studentName:   { type: String, required: true, trim: true, maxlength: 100 },
    classApplying: { type: String, required: true, maxlength: 50 },
    message:       { type: String, default: null, maxlength: 2000 },
    status:        { type: String, enum: ['NEW', 'CONTACTED', 'CLOSED'], default: 'NEW', index: true },
    ipHash:        { type: String, default: null },
    userAgent:     { type: String, default: null, maxlength: 300 },
  },
  { timestamps: true }
);

enquirySchema.index({ createdAt: -1 });

export type EnquiryDoc = InferSchemaType<typeof enquirySchema>;
export const Enquiry = mongoose.model('Enquiry', enquirySchema);