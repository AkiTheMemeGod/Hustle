import mongoose from 'mongoose';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const connectDB = async (maxAttempts = 15) => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/freelanceos';

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await mongoose.connect(uri);
      console.log('MongoDB connected');
      return;
    } catch (err) {
      if (attempt === maxAttempts) throw err;
      console.log(`MongoDB not ready (attempt ${attempt}/${maxAttempts}), retrying...`);
      await sleep(2000);
    }
  }
};
