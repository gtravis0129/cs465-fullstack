const Trip = require('../models/trip');

// GET: list all trips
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

// GET: find a single trip by code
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

// POST: add a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const newTrip = await Trip.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });
        return res.status(201).json(newTrip);
    } catch (err) {
        return res.status(400).json(err);
    }
};

// PUT: update an existing trip by code
const tripsUpdateTrip = async (req, res) => {
    try {
        const updatedTrip = await Trip.findOneAndUpdate(
            { code: req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            { new: true }
        );
        if (!updatedTrip) {
            return res.status(404).json({ message: `Trip not found with code: ${req.params.tripCode}` });
        }
        return res.status(200).json(updatedTrip);
    } catch (err) {
        return res.status(500).json(err);
    }
};

// DELETE: remove a trip by code
const tripsDeleteTrip = async (req, res) => {
    try {
        const deletedTrip = await Trip.findOneAndDelete({ code: req.params.tripCode });
        if (!deletedTrip) {
            return res.status(404).json({ message: `Trip not found with code: ${req.params.tripCode}` });
        }
        return res.status(204).send();
    } catch (err) {
        return res.status(500).json(err);
    }
};

module.exports = {
    tripsList,
    tripsFindCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};