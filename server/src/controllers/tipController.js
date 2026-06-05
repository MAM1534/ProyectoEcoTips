const Tip = require('../models/Tip');

exports.getAllTips = async (req, res) => {
  const tips = await Tip.find();
  res.json(tips);
};

exports.createTip = async (req, res) => {
  const tip = new Tip(req.body);
  await tip.save();
  res.status(201).json(tip);
};
