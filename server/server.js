import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import checkRoutes from './routes/check.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use('/api', checkRoutes);

// health check
app.get('/', (req, res) => {
  res.send('TruthCheck Backend is running');
});

// connect to MongoDB (uses .env MONGODB_URI)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/truthcheck';
mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => {
    console.warn('⚠️ MongoDB connection failed (demo will still work without saving):', err.message);
  });

// start server
app.listen(PORT, () => {
  console.log(`🚀 TruthCheck server listening on http://localhost:${PORT}`);
});