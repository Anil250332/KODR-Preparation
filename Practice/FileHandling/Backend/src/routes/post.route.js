const express = require('express');
const {createPost} = require("../controller/post.controller");
const upload = require('../config/multer');

const router = express.Router();

router.post('/posts', upload.single('image'), createPost);

module.exports = router;