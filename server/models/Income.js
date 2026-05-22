import mongoose from 'mongoose';

const incomeSchema = new mongoose.Schema(
  {
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client' },
    description: { type: String, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, enum: ['INR', 'USD'], required: true },
    type: {
      type: String,
      enum: ['Deposit', 'Final Payment', 'Retainer', 'Other'],
      default: 'Other',
    },
    receivedDate: { type: Date, default: Date.now },
    paymentMethod: String,
  },
  { timestamps: true }
);

export default mongoose.model('Income', incomeSchema);
