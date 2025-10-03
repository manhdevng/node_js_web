const express = require('express');
const router = express.Router();

const newController = require('../app/controllers/NewsController');

// tuyến đường gốc / phải đưa xuống dưới cùng (đọc từ trên xuống) nếu nó match với tuyến đầu rồi thì không xét các tuyến dưới nữa
router.use('/:slug', newController.show);
router.use('/', newController.index);


module.exports = router;