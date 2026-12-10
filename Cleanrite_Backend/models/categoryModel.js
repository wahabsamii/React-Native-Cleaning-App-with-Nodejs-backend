import mongoose from 'mongoose';

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  imageUrl: { type: String, required: true }, // Add image URL
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Category', CategorySchema);
