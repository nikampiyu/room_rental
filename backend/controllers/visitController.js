const Visit = require('../models/Visit');

// @desc    Schedule a visit
exports.scheduleVisit = async (req, res) => {
  const { roomId, scheduledAt } = req.body;

  try {
    const newVisit = await Visit.create({
      user: req.user._id,
      room: roomId,
      scheduledAt,
    });

    res.status(201).json(newVisit);
  } catch (err) {
    res.status(500).json({ message: 'Could not schedule visit', error: err.message });
  }
};
// ✅ Add this:
exports.getAllVisits = async (req, res) => {
  try {
    const visits = await Visit.find({ user: req.user._id }).populate('room');
    res.json(visits);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch visits', error: err.message });
  }
};
// DELETE /api/visits/:id
exports.deleteVisit = async (req, res) => {
  try {
    const visit = await Visit.findByIdAndDelete(req.params.id);

    if (!visit) {
      return res.status(404).json({ message: 'Visit not found' });
    }

    res.status(200).json({ message: 'Visit deleted successfully' });
  } catch (err) {
    console.error('Error deleting visit:', err); // Always log the error!
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};