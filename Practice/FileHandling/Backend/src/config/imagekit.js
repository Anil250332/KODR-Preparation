const Imagekit = require("imagekit");

const imagekit = new Imagekit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});
const SendFileToIk = async (file, fileName) => {
  return await imagekit.upload({
    file,
    fileName,
  });
};

module.exports = { imagekit, SendFileToIk };