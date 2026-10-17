import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  targetId: { type: String, required: true },
  authorName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] }
}, { timestamps: true });

export default mongoose.models.Review || mongoose.model('Review', reviewSchema);
