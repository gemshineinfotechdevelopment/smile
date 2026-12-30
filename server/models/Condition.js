import mongoose from 'mongoose';

const conditionSchema = new mongoose.Schema(
  {
    order: {
      type: Number,
      default: 0,
    },
    name: {
      en: { type: String, required: [true, 'English condition name is required'], trim: true },
      ta: { type: String, required: [true, 'Tamil condition name is required'], trim: true },
    },
    category: {
      type: String,
      enum: ['spine', 'joints', 'nerve-head', 'internal-stress'],
      required: [true, 'Category is required'],
    },
    recommendedTherapies: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model('Condition', conditionSchema);
