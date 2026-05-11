import './env-loader'; // MUST BE FIRST
import mongoose from 'mongoose';
import app from './app';
import path from 'path';


console.log('[DEPLOYMENT] Environment Check:');
console.log('- PORT:', process.env.PORT || '5000 (default)');
console.log('- MONGO:', process.env.MONGODB_URI ? 'FOUND' : 'MISSING');
console.log('- CLOUDINARY:', process.env.CLOUDINARY_CLOUD_NAME || 'MISSING');



const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/urbanai';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
