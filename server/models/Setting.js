import mongoose from 'mongoose';

const biTextField = {
  en: { type: String, required: true, trim: true },
  ta: { type: String, required: true, trim: true },
};

const logoSchema = new mongoose.Schema(
  {
    url: { type: String, trim: true, default: '' },
    size: { type: Number, min: 32, max: 80 },
    shape: { type: String, enum: ['circle', 'rounded', 'square'] },
    showBorder: { type: Boolean },
  },
  { _id: false }
);

const settingSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'clinic', unique: true },
    name: biTextField,
    motto: biTextField,
    tagline: biTextField,
    secondaryTagline: biTextField,
    address: biTextField,
    phoneDisplay: { type: String, required: true, trim: true },
    whatsappNumber: { type: String, required: true, trim: true },
    hours: biTextField,
    logo: { type: logoSchema, default: undefined },
  },
  { timestamps: true }
);

export default mongoose.model('Setting', settingSchema);
