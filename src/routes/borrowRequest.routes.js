const express = require('express');
const {
  createBorrowRequest,
  getBorrowRequests,
  getBorrowRequestById,
  updateBorrowRequestStatus,
} = require('../controllers/borrowRequest.controller');

const router = express.Router();

router.route('/').post(createBorrowRequest).get(getBorrowRequests);
router.get('/:id', getBorrowRequestById);
router.patch('/:id', updateBorrowRequestStatus);

module.exports = router;
