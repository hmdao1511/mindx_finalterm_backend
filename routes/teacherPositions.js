const express = require('express');
const TeacherPosition = require('../models/TeacherPosition');
const router = express.Router();

// lấy danh sách toàn bộ thông tin của các vị trí công tác
router.get('/', async (req, res) => {
  try {
    const positions = await TeacherPosition.find({ isDeleted: false });
    res.status(200).json(positions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// taoj mới thông tin vị trí công tác
router.post('/', async (req, res) => {
  try {
    const { name, code, des, isActive } = req.body;
    
    const existingPosition = await TeacherPosition.findOne({ code });
    if (existingPosition) {
      return res.status(400).json({ error: 'Mã vị trí (code) đã tồn tại.' });
    }

    const newPosition = new TeacherPosition({ name, code, des, isActive });
    await newPosition.save();
    res.status(201).json(newPosition);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;