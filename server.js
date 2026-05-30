require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const teacherRoutes = require('./routes/teachers');
const teacherPositionRoutes = require('./routes/teacherPositions');

const app = express();

// Middleware
app.use(cors()); // Cực kỳ quan trọng để Frontend gọi được API
app.use(express.json()); // Đọc dữ liệu JSON từ request body


app.use('/teachers', teacherRoutes);
app.use('/teacher-positions', teacherPositionRoutes);

// config môngodb connnection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Đã kết nối MongoDB thành công!');
    
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server Backend running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Connection Error MongoDB:', err);
  });