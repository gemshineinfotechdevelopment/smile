import mongoose from 'mongoose';

const biTextSchema = new mongoose.Schema(
  {
    en: { type: String, required: true, trim: true },
    ta: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const programSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: { type: biTextSchema, required: true },
    subtitle: { type: biTextSchema, required: true },
    focusAreas: { type: [biTextSchema], default: [] },
    includedTherapies: { type: [String], default: [] },
    recommendedFor: { type: biTextSchema, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Program', programSchema);
