import mongoose from 'mongoose';

const SalesSchema = new mongoose.Schema(
  {
    saleName: {
      type: String,
      required: [true, 'Please provide a sale name'],
      trim: true,
      maxlength: [100, 'Sale name cannot be more than 100 characters'],
    },
    status: {
      type: String,
      enum: ['Open', 'Lost', 'Sold', 'Stalled'],
      default: 'Open',
      required: true,
    },
    amount: {
      type: String,
      required: [true, 'Please provide an amount'],
      match: [/^\d+(\.\d{1,2})?$/, 'Please provide a valid amount'],
    },
    stage: {
      type: String,
      required: [true, 'Please provide a stage'],
      trim: true,
    },
    nextActivityDate: {
      type: String,
      required: [true, 'Please provide next activity date'],
    },
    saleDate: {
      type: String,
      default: () => {
        const date = new Date();
        return date.toLocaleDateString('en-GB');
      },
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Sales || mongoose.model('Sales', SalesSchema);
