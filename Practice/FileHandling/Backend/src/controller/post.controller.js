const { SendFileToIk } = require("../config/imagekit");

exports.createPost = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'An image file is required.' });
  }

  let media = req.file;
  let uploadResponse = await SendFileToIk(media.buffer, media.originalname);
  console.log('Upload response:', uploadResponse);
  return res.status(201).json({
    file: media,
    data: req.body,
  });
};
