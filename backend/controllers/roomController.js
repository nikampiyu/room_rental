const Room = require('../models/Room');

// @desc    Get all rooms (with optional BHK filter)
exports.getRooms = async (req, res) => {
  const filter = {};

  if (req.query.bhk) {
    filter.bhk = req.query.bhk; // e.g. '1BHK', '2BHK'
  }

  if (req.query.location) {
    filter.location = { $regex: req.query.location, $options: 'i' }; // Case-insensitive partial match
  }
  
  try {
    const rooms = await Room.find(filter).sort({ createdAt: -1 });
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching rooms', error: err.message });
  }
};

// @desc    Get room by ID
exports.getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found' });

    res.json(room);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching room', error: err.message });
  }
};
