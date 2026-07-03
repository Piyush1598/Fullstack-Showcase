// Run with:  npm run seed          (imports an admin user + sample products)
//            npm run seed:destroy  (wipes users, products, orders)
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
import products from './data/products.js';

dotenv.config();
await connectDB();

const importData = async () => {
  try {
    // Wipe existing data first so re-running the seeder is safe/idempotent.
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123', // hashed automatically by the User model's pre-save hook
      isAdmin: true,
    });

    const sampleProducts = products.map((product) => ({
      ...product,
      user: adminUser._id,
    }));

    await Product.insertMany(sampleProducts);

    console.log('Data imported!');
    console.log('Admin login -> email: admin@example.com | password: admin123');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('Data destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// process.argv looks like: ['node', 'seeder.js', '-d']
// argv[2] is the first flag passed after the filename.
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
