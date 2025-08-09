const express = require('express');
const router = express.Router();
const {
  scheduleVisit,
  getAllVisits,
  deleteVisit
} = require('../controllers/visitController');
const protect = require('../middlewares/authMiddleware');

// POST /api/visits
router.post('/', protect, scheduleVisit);

// GET /api/visits/my
router.get('/my', protect, getAllVisits);

router.delete('/:id', protect, deleteVisit); // `protect` ensures only logged-in users
module.exports = router; 