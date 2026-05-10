import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';

console.log('--- Initializing Cloudinary ---');
console.log('Cloud Name:', process.env.CLOUDINARY_CLOUD_NAME ? 'FOUND' : 'MISSING');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    return {
      folder: 'urbanai_reports',
      // No forced format to avoid conversion issues
      public_id: `report-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };
  },
});

export const upload = multer({ storage: storage });
export default cloudinary;
