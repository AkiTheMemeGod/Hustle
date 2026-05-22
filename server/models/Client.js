import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const clientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    businessName: String,
    email: String,
    phone: String,
    whatsapp: String,
    location: String,
    country: { type: String, enum: ['India', 'USA', 'Other'], default: 'India' },
    currency: { type: String, enum: ['INR', 'USD'], default: 'INR' },
    source: String,
    status: {
      type: String,
      enum: ['Lead', 'Prospect', 'Active Client', 'Past Client', 'Lost'],
      default: 'Lead',
    },
    notes: String,
    noteLog: [noteSchema],
    followUpDate: Date,
  },
  { timestamps: true }
);

export default mongoose.model('Client', clientSchema);
