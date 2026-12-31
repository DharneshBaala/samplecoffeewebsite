import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    inquiryType: {
      type: String,
      required: true,
      enum: ["Table Reservation", "Private Catering", "Wholesale Beans", "General Question"],
    },
    preferredDate: { type: String, trim: true, maxlength: 40, default: "" },
    guests: { type: Number, min: 1, max: 200, default: 2 },
    message: { type: String, required: true, trim: true, maxlength: 1200 },
    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

export const Inquiry = mongoose.model("Inquiry", inquirySchema);
