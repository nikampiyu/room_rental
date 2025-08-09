const Room = require('../models/Room');
const Visit = require('../models/Visit');

// @desc Admin creates a room
const createRoom = async (req, res) => {
  const { title, description,bhk, rent, location} = req.body;

  try {
    const photoPaths = req.files.map(file => `/uploads/${file.filename}`);

    const room = await Room.create({
      title,
      description,
      bhk,
      rent,
      brokerage: Math.floor(rent / 2),
      location,
      photos: photoPaths
    });

    res.status(201).json(room);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create room', error: err.message });
  }
};

// @desc Get all visits
const getAllVisits = async (req, res) => {
  try {
    const visits = await Visit.find()
      .populate('user', 'name email mobile')
      .populate('room', 'title rent location');

    res.json(visits);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc Get all rooms
const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch rooms' });
  }
};
// @desc Admin deletes a room
const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    await room.deleteOne(); // or Room.findByIdAndDelete(req.params.id);
    res.json({ message: 'Room deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// ✅ Export all three together
module.exports = {
  createRoom,
  getAllVisits,
  getAllRooms,
  deleteRoom,
};
