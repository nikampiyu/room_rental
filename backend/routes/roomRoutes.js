const express = require('express');
const router = express.Router();
const {
  getRooms,
  getRoomById,
} = require('../controllers/roomController');

// GET all rooms
router.get('/', getRooms);

// GET single room
router.get('/:id', getRoomById);

module.exports = router;
