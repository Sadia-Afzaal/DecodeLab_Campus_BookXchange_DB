const Book = require('../models/Book');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

const createBook = asyncHandler(async (req, res) => {
  const { title, author, isbn, owner } = req.body;

  const ownerExists = await User.findById(owner);
  if (!ownerExists) throw new ApiError(404, 'Owner does not exist');

  const book = await Book.create({ title, author, isbn, owner });
  res.status(201).json(new ApiResponse(201, book, 'Book listed successfully'));
});

const getBooks = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.available !== undefined) {
    filter.isAvailable = req.query.available === 'true';
  }

  const books = await Book.find(filter)
    .populate('owner', 'name email department')
    .sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, books));
});

const getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id).populate('owner', 'name email department');
  if (!book) throw new ApiError(404, 'Book not found');
  res.status(200).json(new ApiResponse(200, book));
});

const updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!book) throw new ApiError(404, 'Book not found');
  res.status(200).json(new ApiResponse(200, book, 'Book updated'));
});

const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) throw new ApiError(404, 'Book not found');
  res.status(200).json(new ApiResponse(200, null, 'Book removed'));
});

module.exports = {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
};
