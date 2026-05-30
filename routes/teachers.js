const express = require('express');
const User = require('../models/User');
const Teacher = require('../models/Teacher');
const router = express.Router();

const generateCode = () => {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
};

// lấy danh sách toàn bộ thông tin giáo viên
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

        const teachers = await Teacher.find({ isDeleted: false })
        .populate('userId', 'name email phoneNumber address') // lấy thông tin từ bảng User
        .populate('teacherPositions', 'name code') // lấy thông tin từ bảng TecaherPosition
        .skip(skip)
        .limit(limit);

    const total = await Teacher.countDocuments({ isDeleted: false });

    res.status(200).json({
      data: teachers,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// tạo record giáo viên mới
router.post('/', async (req, res) => {
  try {
    // dữ liệu User
    const { name, email, phoneNumber, address, identity, dob } = req.body;
    // dữ liệu Teacher
    const { isActive, startDate, endDate, teacherPositions, degrees } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'Email đã tồn tại!' });

    const newUser = new User({
      name, email, phoneNumber, address, identity, dob, role: 'TEACHER'
    });
    const savedUser = await newUser.save();

    let code;
    let isCodeUnique = false;
    while (!isCodeUnique) {
      code = generateCode();
      const existingTeacher = await Teacher.findOne({ code });
      if (!existingTeacher) isCodeUnique = true;
    }

    // tạo Teacher liên kết với User vừa tạo
    const newTeacher = new Teacher({
      userId: savedUser._id,
      code,
      isActive, startDate, endDate, teacherPositions, degrees
    });

    await newTeacher.save();
    res.status(201).json({ message: 'Tạo giáo viên thành công', teacher: newTeacher });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;