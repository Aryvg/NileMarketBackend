const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    // choose folder & file type depending on the field name
    const isVideo = file.fieldname === 'video';
    return {
      folder: isVideo ? 'products/videos' : 'products',
      resource_type: isVideo ? 'video' : 'image',
      allowed_formats: isVideo
        ? ['mp4', 'mov', 'webm', 'avi']
        : ['jpg', 'png', 'jpeg', 'webp'],
    };
  },
});

const upload = multer({ storage });

module.exports = upload;