import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  originalText: { type: String, required: true },
  sourceUrl: { type: String, default: null },
  verdict: { type: String, required: true }, // 'v-false', 'v-mislead', 'v-mixed', 'v-credible'
  title: { type: String, required: true },
  blurb: { type: String, required: true },
  claimRows: { type: Array, default: [] },
  flagRows: { type: Array, default: [] },
  results: { type: Array, default: [] },
  sourceCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Report', reportSchema);