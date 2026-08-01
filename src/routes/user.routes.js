const express = require('express');
const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserHistory,
} = require('../controllers/user.controller');

const router = express.Router();

router.route('/').post(createUser).get(getUsers);
router.route('/:id').get(getUserById).put(updateUser).delete(deleteUser);
router.get('/:id/history', getUserHistory);

module.exports = router;
