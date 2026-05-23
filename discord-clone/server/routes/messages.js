const router = require('express').Router();
const Message = require('../models/Message');
const auth = require('../middleware/authMiddleware');

// Get messages by channel
router.get('/:channelId', auth, async (req, res) => {
  const messages = await Message.find({ channel: req.params.channelId })
    .populate('sender', 'username')
    .sort({ createdAt: 1 });
  res.json(messages);
});

// Save message
router.post('/', auth, async (req, res) => {
  try {
    const message = await Message.create({
      content: req.body.content,
      sender: req.user.id,
      channel: req.body.channelId,
      username: req.body.username,
    });
    res.json(message);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;