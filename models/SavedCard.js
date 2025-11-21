const mongoose = require('mongoose');
const savedCardSchema = new mongoose.Schema({
  userId: String,
  collegeId: String,
  cardData: Object
});
module.exports = mongoose.model('SavedCard', savedCardSchema);
