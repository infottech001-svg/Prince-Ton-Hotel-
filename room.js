const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    roomNumber: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    amenities: { type: String, default: '' },
    image: { type: String, required: true },
    status: { type: String, default: 'Available' }
});

module.exports = mongoose.model('Room', roomSchema);
