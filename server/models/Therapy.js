import mongoose from 'mongoose';

const biTextSchema = new mongoose.Schema(
  {
    en: { type: String, required: true, trim: true },
    ta: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const therapySchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    imageKey: {
      type: String,
      default: 'chiropractic',
      trim: true,
    },
    imageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    name: { type: biTextSchema, required: true },
    badge: {
      en: { type: String, default: '', trim: true },
      ta: { type: String, default: '', trim: true },
    },
    shortDesc: { type: biTextSchema, required: true },
    whatIsIt: { type: biTextSchema, required: true },
    benefits: { type: [biTextSchema], default: [] },
    suitableFor: { type: [biTextSchema], default: [] },
    helpsWith: { type: [biTextSchema], default: [] },
    priorBookingRequired: { type: Boolean, default: false },
    highlight: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Therapy', therapySchema);
