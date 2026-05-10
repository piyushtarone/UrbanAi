import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import User from '../modules/users/user.model';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/urbanai';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const adminEmail = 'admin@gmail.com';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('Admin already exists. Updating password...');
      existingAdmin.password = 'Admin@123';
      existingAdmin.role = 'admin';
      await existingAdmin.save();
    } else {
      console.log('Creating new admin...');
      await User.create({
        email: adminEmail,
        password: 'Admin@123',
        name: 'System Admin',
        role: 'admin'
      });
    }

    console.log('Admin seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
