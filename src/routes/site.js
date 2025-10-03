const express = require('express');
const router = express.Router();

const siteController = require('../app/controllers/Sitecontroller');

// tuyến đường gốc / phải đưa xuống dưới cùng (đọc từ trên xuống) nếu nó match với tuyến đầu rồi thì không xét các tuyến dưới nữa
router.use('/search', siteController.search);
router.use('/', siteController.index);


module.exports = router;