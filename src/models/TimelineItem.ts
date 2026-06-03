import mongoose from 'mongoose';

const TimelineItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  organization: { type: String, required: true },
  dateRange: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['education', 'experience', 'certification', 'training', 'award'], required: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.models.TimelineItem || mongoose.model('TimelineItem', TimelineItemSchema);
