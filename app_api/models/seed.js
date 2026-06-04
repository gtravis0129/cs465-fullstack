const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Trip = require('./trip');

const dbURI = 'mongodb://127.0.0.1/travlr';

mongoose.connect(dbURI);

const tripsPath = path.join(__dirname, '../../data/trips.json');
const trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

async function seedDB() {
  try {
    await Trip.deleteMany({});
    console.log('Old trip data removed.');

    await Trip.insertMany(trips);
    console.log('New trip data seeded successfully.');

    mongoose.connection.close();
  } catch (err) {
    console.error('Error seeding database:', err);
    mongoose.connection.close();
  }
}

seedDB();