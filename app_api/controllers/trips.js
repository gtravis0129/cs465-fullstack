const Trip = require('../models/trip');

const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});
        if (!trips || trips.length === 0) {
            return res.status(404).json({ message: 'No trips found' });
        }
        return res.status(200).json(trips);
    } catch (err) {
        return res.status(500).json(err);
    }
};

const tripsFindCode = async (req, res) => {
    try {
        const trip = await Trip.find({ code: req.params.tripCode });
        if (!trip || trip.length === 0) {
            return res.status(404).json({ message: `Trip not found with code: ${req.params.tripCode}` });
        }
        return res.status(200).json(trip);
    } catch (err) {
        return res.status(500).json(err);
    }
};

module.exports = {
    tripsList,
    tripsFindCode
};