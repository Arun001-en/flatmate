import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  senderId: { type: String, required: true },
  receiverId: { type: String, required: true },
  text: { type: String, default: '' },
  image: { type: String, default: null },
  isRead: { type: Boolean, default: false },
  timestamp: { type: String, default: () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
}, { timestamps: true });

export default mongoose.models.Message || mongoose.model('Message', messageSchema);
