const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  bhk: {
  type: String, // or Number
  required: true,
  enum: ['1BHK', '2BHK', '3BHK'] // or use numbers like 1, 2, 3
  },

  rent: {
    type: Number,
    required: true,
  },

  brokerage: {
    type: Number,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },
  
  photos: [
    {
      type: String, // File paths or URLs
    },
  ],

  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('Room', roomSchema);
