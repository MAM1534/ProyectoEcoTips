const express = require('express');
const router = express.Router();
const Tip = require('../models/Tip');

router.get('/', async (req, res) => {
  try {
    const tips = await Tip.find().populate('autor', 'nombre');
    res.json(tips);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  const tip = new Tip(req.body);
  try {
    const nuevoTip = await tip.save();
    res.status(201).json(nuevoTip);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
