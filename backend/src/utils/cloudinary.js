const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Set up Cloudinary storage for multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'fashion-voting-platform', // The folder in Cloudinary where images will be stored
    allowed_formats: ['jpg', 'png'], // Allowed image formats
  },
});

// Multer middleware for handling file uploads
const upload = multer({ storage: storage });

module.exports = { cloudinary, upload };