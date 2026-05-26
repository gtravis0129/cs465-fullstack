const mongoose = require('mongoose');

const dbURI = 'mongodb://127.0.0.1/travlr';

mongoose.connect(dbURI);

// Connection events
mongoose.connection.on('connected', () => {
  console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', err => {
  console.log('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// For nodemon restarts and app termination
process.once('SIGUSR2', () => {
  mongoose.connection.close(() => {
    console.log('Mongoose disconnected on nodemon restart');
    process.kill(process.pid, 'SIGUSR2');
  });
});

process.on('SIGINT', () => {
  mongoose.connection.close(() => {
    console.log('Mongoose disconnected on app termination');
    process.exit(0);
  });
});

process.on('SIGTERM', () => {
  mongoose.connection.close(() => {
    console.log('Mongoose disconnected on SIGTERM');
    process.exit(0);
  });
});

require('./trip');
module.exports = mongoose;