const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  proficiency: { type: Number, default: 80 }
}, { timestamps: true });

module.exports = mongoose.model('Skill', SkillSchema);
