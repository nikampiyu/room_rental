const express = require('express');
const router = express.Router();
const protect = require('../middlewares/authMiddleware');
const adminOnly = require('../middlewares/adminMiddleware');

const upload = require('../middlewares/uploadMiddleware');
const { createRoom, getAllVisits, getAllRooms, deleteRoom } = require('../controllers/adminController');
// Admin creates room (with up to 5 images)
router.post(
  '/rooms',
  protect,
  adminOnly,
  upload.array('photos', 5),
  createRoom
);
router.get('/visits', protect, adminOnly, getAllVisits);

router.get('/rooms', protect, adminOnly, getAllRooms);

router.delete(
  '/rooms/:id',
  protect,
  adminOnly,
  deleteRoom
);

module.exports = router;
