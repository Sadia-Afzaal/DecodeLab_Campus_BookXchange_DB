const mongoose = require('mongoose');

const borrowRequestSchema = new mongoose.Schema(
  {
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: [true, 'Book reference is required'],
    },
    borrower: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Borrower reference is required'],
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'returned'],
      default: 'pending',
    },
    borrowDate: {
      type: Date,
    },
    returnDate: {
      type: Date,
      validate: {
        validator: function (value) {
          if (!value || !this.borrowDate) return true;
          return value > this.borrowDate;
        },
        message: 'returnDate must be after borrowDate',
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('BorrowRequest', borrowRequestSchema);
