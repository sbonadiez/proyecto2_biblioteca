import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  genre: String,
  publisher: String,
  publishedAt: Date,
  available: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false }
});

export default mongoose.model('Book', bookSchema);
