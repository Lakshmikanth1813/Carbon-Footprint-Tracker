// Get achievements (dummy data for now)
exports.getAchievements = async (req, res) => {
    try {
        // TODO: Implement actual achievement logic based on user activities
        const achievements = [
            {
                id: 1,
                title: "First Steps 🌱",
                description: "Logged your first carbon activity"
            },
            {
                id: 2,
                title: "Green Warrior 🛡️",
                description: "Logged 10 activities"
            },
            {
                id: 3,
                title: "Carbon Crusher 💪",
                description: "Tracked activities for 30 days"
            }
        ];

        res.json(achievements);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
