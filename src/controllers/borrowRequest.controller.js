const BorrowRequest = require('../models/BorrowRequest');
const Book = require('../models/Book');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

const createBorrowRequest = asyncHandler(async (req, res) => {
  const { book: bookId, borrower: borrowerId } = req.body;

  const book = await Book.findById(bookId);
  if (!book) throw new ApiError(404, 'Book not found');

  const borrower = await User.findById(borrowerId);
  if (!borrower) throw new ApiError(404, 'Borrower not found');

  if (book.owner.equals(borrower._id)) {
    throw new ApiError(400, 'You cannot borrow your own book');
  }

  if (!book.isAvailable) {
    throw new ApiError(400, 'Book is currently unavailable');
  }

  const request = await BorrowRequest.create({
    book: bookId,
    borrower: borrowerId,
    status: 'pending',
  });

  res.status(201).json(new ApiResponse(201, request, 'Borrow request created'));
});

const getBorrowRequests = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;

  const requests = await BorrowRequest.find(filter)
    .populate('book', 'title author isbn')
    .populate('borrower', 'name email')
    .sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, requests));
});

const getBorrowRequestById = asyncHandler(async (req, res) => {
  const request = await BorrowRequest.findById(req.params.id)
    .populate('book', 'title author isbn')
    .populate('borrower', 'name email');
  if (!request) throw new ApiError(404, 'Borrow request not found');
  res.status(200).json(new ApiResponse(200, request));
});

const updateBorrowRequestStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const allowedStatuses = ['approved', 'rejected', 'returned'];

  if (!allowedStatuses.includes(status)) {
    throw new ApiError(400, `Status must be one of: ${allowedStatuses.join(', ')}`);
  }

  const request = await BorrowRequest.findById(req.params.id);
  if (!request) throw new ApiError(404, 'Borrow request not found');

  const book = await Book.findById(request.book);
  if (!book) throw new ApiError(404, 'Associated book not found');

  if (status === 'approved') {
    if (!book.isAvailable) throw new ApiError(400, 'Book is no longer available');
    book.isAvailable = false;
    request.borrowDate = new Date();
  }

  if (status === 'returned') {
    book.isAvailable = true;
    request.returnDate = new Date();
  }

  request.status = status;

  await book.save();
  await request.save();

  res.status(200).json(new ApiResponse(200, request, `Request marked as ${status}`));
});

module.exports = {
  createBorrowRequest,
  getBorrowRequests,
  getBorrowRequestById,
  updateBorrowRequestStatus,
};
