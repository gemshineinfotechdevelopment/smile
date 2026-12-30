import mongoose from 'mongoose';

const biTextField = {
  en: { type: String, required: true, trim: true },
  ta: { type: String, required: true, trim: true },
};

const optionalBiTextSchema = new mongoose.Schema(
  {
    en: { type: String, trim: true, default: '' },
    ta: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const aboutValueSchema = new mongoose.Schema(
  {
    title: { type: optionalBiTextSchema, required: true },
    desc: { type: optionalBiTextSchema, required: true },
  },
  { _id: false }
);

const whyChooseItemSchema = new mongoose.Schema(
  {
    title: { type: optionalBiTextSchema, required: true },
    description: { type: optionalBiTextSchema, required: true },
  },
  { _id: false }
);

const aboutSchema = new mongoose.Schema(
  {
    badge: { type: optionalBiTextSchema, default: undefined },
    introParagraph1: { type: optionalBiTextSchema, default: undefined },
    introParagraph2: { type: optionalBiTextSchema, default: undefined },
    sanctuaryQuote: { type: optionalBiTextSchema, default: undefined },
    values: { type: [aboutValueSchema], default: undefined },
    whyChooseUs: { type: [whyChooseItemSchema], default: undefined },
  },
  { _id: false }
);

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
    about: { type: aboutSchema, default: undefined },
  },
  { timestamps: true }
);

export default mongoose.model('Setting', settingSchema);
