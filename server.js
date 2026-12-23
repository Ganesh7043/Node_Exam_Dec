const express = require('express');
const app = express();
const travelRoutes = require('./routes/travelRoutes');


app.use(express.json());
app.use(travelRoutes);

// Basic home route
app.get('/', (req, res) => {
  res.status(200).send('Travel Blog API is running');
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
