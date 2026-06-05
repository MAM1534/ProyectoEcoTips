const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const tipRoutes = require('./routes/tips');
const userRoutes = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api/tips', tipRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'EcoTips API corriendo 🌿' });
});

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ecotips')
  .then(() => app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`)))
  .catch(err => console.error('Error:', err));

module.exports = app;
