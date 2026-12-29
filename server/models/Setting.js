import mongoose from 'mongoose';

const biTextField = {
  en: { type: String, required: true, trim: true },
  ta: { type: String, required: true, trim: true },
};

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
  },
  { timestamps: true }
);

export default mongoose.model('Setting', settingSchema);
