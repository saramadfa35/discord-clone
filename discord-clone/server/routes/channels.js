const router = require('express').Router();
const Channel = require('../models/Channel');
const auth = require('../middleware/authMiddleware');

// Get all channels
router.get('/', auth, async (req, res) => {
  const channels = await Channel.find();
  res.json(channels);
});

// Create channel
router.post('/', auth, async (req, res) => {
  try {
    const channel = await Channel.create({
      name: req.body.name,
      description: req.body.description,
      createdBy: req.user.id,
    });
    res.json(channel);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;