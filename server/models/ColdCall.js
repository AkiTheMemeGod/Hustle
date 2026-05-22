import mongoose from 'mongoose';

const coldCallSchema = new mongoose.Schema(
  {
    businessName: { type: String, required: true },
    contactName: String,
    phone: String,
    country: { type: String, enum: ['India', 'USA', 'Other'], default: 'India' },
    niche: String,
    city: String,
    callDate: { type: Date, default: Date.now },
    outcome: {
      type: String,
      enum: ['No Answer', 'Not Interested', 'Callback Requested', 'Interested', 'Converted to Client'],
      default: 'No Answer',
    },
    notes: String,
    followUpDate: Date,
    linkedClient: { type: mongoose.Schema.Types.ObjectId, ref: 'Client' },
  },
  { timestamps: true }
);

export default mongoose.model('ColdCall', coldCallSchema);
