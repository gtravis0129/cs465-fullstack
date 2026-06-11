const tripsEndpoint = 'http://localhost:3000/api/trips';

const travel = async (req, res) => {
  try {
    const response = await fetch(tripsEndpoint);
    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }
    const trips = await response.json();
    res.render('travel', {
      title: 'Travlr Getaways',
      trips: trips
    });
  } catch (err) {
    console.error('Error fetching trips from API:', err.message);
    res.status(500).render('error', {
      message: 'Unable to load trips',
      error: { status: 500, stack: '' }
    });
  }
};

module.exports = {
  travel
};