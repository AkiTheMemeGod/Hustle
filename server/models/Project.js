import mongoose from 'mongoose';

const deliverableSchema = new mongoose.Schema(
  {
    item: { type: String, required: true },
    done: { type: Boolean, default: false },
  },
  { _id: true }
);

const projectSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
    title: { type: String, required: true },
    description: String,
    type: {
      type: String,
      enum: [
        'Starter Website',
        'SEO Landing Page',
        'E-commerce',
        'Redesign',
        'Maintenance Retainer',
        'Other',
      ],
      default: 'Starter Website',
    },
    status: {
      type: String,
      enum: ['Not Started', 'In Progress', 'In Review', 'Completed', 'On Hold', 'Cancelled'],
      default: 'Not Started',
    },
    currency: { type: String, enum: ['INR', 'USD'], default: 'INR' },
    agreedPrice: { type: Number, default: 0 },
    depositPaid: { type: Boolean, default: false },
    depositAmount: { type: Number, default: 0 },
    finalPaymentReceived: { type: Boolean, default: false },
    startDate: Date,
    deadline: Date,
    completedDate: Date,
    techStack: [String],
    deliverables: [deliverableSchema],
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
