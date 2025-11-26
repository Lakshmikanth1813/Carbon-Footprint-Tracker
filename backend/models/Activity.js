const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    activity: { type: String, required: true },
    amount: { type: Number, required: true },
    unit: { type: String, required: true },
    carbonImpact: { type: Number, required: true }, // in kg CO₂
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Activity', ActivitySchema);
