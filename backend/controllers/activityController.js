const Activity = require('../models/Activity');

// Carbon emission factors (kg CO₂ per unit)
const EMISSION_FACTORS = {
    car: 0.195, // per km
    bus: 0.089, // per km
    train: 0.041, // per km
    flight: 0.255, // per km
    electricity: 0.5, // per kWh
    gas: 2.0, // per m³
    food: 0.5 // per kg (average)
};

// Create activity
exports.createActivity = async (req, res) => {
    try {
        const { activity, amount, unit, date } = req.body;
        const userId = req.userId;

        // Validate required fields
        if (!activity || !amount || !unit) {
            return res.status(400).json({ message: 'Missing required fields: activity, amount, and unit are required' });
        }

        // Convert amount to number
        const amountNum = parseFloat(amount);
        if (isNaN(amountNum) || amountNum <= 0) {
            return res.status(400).json({ message: 'Amount must be a positive number' });
        }

        // Calculate carbon impact based on activity type
        let carbonImpact = 0;
        
        if (EMISSION_FACTORS[activity]) {
            carbonImpact = amountNum * EMISSION_FACTORS[activity];
        } else {
            carbonImpact = amountNum * 0.1; // default factor
        }

        const newActivity = new Activity({
            userId,
            activity,
            amount: amountNum,
            unit,
            carbonImpact,
            date: date || new Date()
        });

        await newActivity.save();
        res.status(201).json({ message: 'Activity logged successfully', activity: newActivity });
    } catch (err) {
        console.error('Error creating activity:', err);
        res.status(500).json({ message: err.message });
    }
};

// Get user activities
exports.getActivities = async (req, res) => {
    try {
        const userId = req.userId;
        const activities = await Activity.find({ userId }).sort({ date: -1 });

        const formattedActivities = activities.map(activity => ({
            id: activity._id,
            name: activity.activity,
            amount: activity.amount,
            unit: activity.unit,
            carbonImpact: activity.carbonImpact.toFixed(2),
            date: activity.date.toISOString().split('T')[0]
        }));

        res.json(formattedActivities);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
