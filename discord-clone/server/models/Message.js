const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  content:   { type: String, required: true },
  sender:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  channel:   { type: mongoose.Schema.Types.ObjectId, ref: 'Channel' },
  username:  { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Message', MessageSchema);