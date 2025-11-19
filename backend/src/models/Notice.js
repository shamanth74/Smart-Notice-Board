import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      default: null,
    },
    pinned: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false, // We're using createdAt manually
  }
);

/**
 * Static method to find active notices
 * Active notices are those where:
 * - Current date is between startDate and endDate, OR
 * - endDate is null/undefined, OR
 * - endDate is after current date
 */
noticeSchema.statics.active = function () {
  const now = new Date();
  return this.find({
    startDate: { $lte: now },
    $or: [
      { endDate: null },
      { endDate: { $gte: now } },
    ],
  });
};

const Notice = mongoose.model('Notice', noticeSchema);

export default Notice;

