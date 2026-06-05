const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/register', async (req, res) => {
  const user = new User(req.body);
  try {
    const nuevoUser = await user.save();
    res.status(201).json({ id: nuevoUser._id, nombre: nuevoUser.nombre });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
