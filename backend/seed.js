/**
 * Seed script: creates demo products and an admin account.
 * Run once: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const Product = require('./src/models/Product');

const products = [
  { name: 'Premium Headphones', category: 'Electronics', price: 2499, oldPrice: 3999, rating: 4.8, emoji: '🎧', color: '#e8eaff', stock: 50, description: 'High-quality wireless over-ear headphones with active noise cancellation and 30-hour battery life.' },
  { name: 'Classic Sneakers', category: 'Fashion', price: 1899, oldPrice: 2999, rating: 4.6, emoji: '👟', color: '#fce9df', stock: 80, description: 'Comfortable everyday sneakers with memory foam insoles and durable rubber soles.' },
  { name: 'Smart Watch', category: 'Electronics', price: 3299, oldPrice: 4999, rating: 4.9, emoji: '⌚', color: '#e5f2ec', stock: 30, description: 'Feature-packed smartwatch with heart rate monitor, GPS, and 7-day battery life.' },
  { name: 'Travel Backpack', category: 'Accessories', price: 1299, oldPrice: 1999, rating: 4.5, emoji: '🎒', color: '#f8edda', stock: 60, description: '35L travel backpack with laptop compartment, anti-theft pockets, and water-resistant fabric.' },
  { name: 'Modern Camera', category: 'Electronics', price: 5499, oldPrice: 6999, rating: 4.7, emoji: '📷', color: '#e9e9e9', stock: 20, description: '24MP mirrorless camera with 4K video recording and 5-axis image stabilization.' },
  { name: 'Stylish Sunglasses', category: 'Fashion', price: 899, oldPrice: 1499, rating: 4.4, emoji: '🕶️', color: '#f4e8ed', stock: 100, description: 'UV400 polarized sunglasses with lightweight frame and scratch-resistant lenses.' },
  { name: 'Wireless Speaker', category: 'Electronics', price: 1599, oldPrice: 2499, rating: 4.6, emoji: '🔊', color: '#e8eaff', stock: 45, description: 'Portable Bluetooth speaker with 360° surround sound and 12-hour playtime.' },
  { name: 'Sports Water Bottle', category: 'Accessories', price: 499, oldPrice: 799, rating: 4.5, emoji: '🥤', color: '#e5f2ec', stock: 200, description: 'BPA-free 1L stainless steel insulated bottle that keeps drinks cold for 24 hours.' },
  { name: 'Running Shoes', category: 'Sports', price: 2199, oldPrice: 3499, rating: 4.7, emoji: '🏃', color: '#fce9df', stock: 70, description: 'Lightweight running shoes with responsive cushioning and breathable mesh upper.' },
  { name: 'Laptop Stand', category: 'Accessories', price: 799, oldPrice: 1299, rating: 4.3, emoji: '💻', color: '#f8edda', stock: 90, description: 'Adjustable aluminum laptop stand with 6 height settings for ergonomic working.' },
  { name: 'Cotton T-Shirt', category: 'Fashion', price: 399, oldPrice: 699, rating: 4.2, emoji: '👕', color: '#f4e8ed', stock: 150, description: '100% organic cotton crew-neck t-shirt, available in 10 colours.' },
  { name: 'Yoga Mat', category: 'Sports', price: 699, oldPrice: 999, rating: 4.6, emoji: '🧘', color: '#e5f2ec', stock: 85, description: 'Non-slip 6mm thick yoga mat with carrying strap, ideal for all practice styles.' },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@shopease.com',
      password: 'Admin@1234',
      role: 'admin',
    });
    console.log('Admin created: admin@shopease.com / Admin@1234');

    // Create demo user
    await User.create({
      name: 'Demo User',
      email: 'user@shopease.com',
      password: 'User@1234',
    });
    console.log('Demo user created: user@shopease.com / User@1234');

    // Insert products
    await Product.insertMany(products.map((p) => ({ ...p, createdBy: admin._id })));
    console.log(`Inserted ${products.length} products`);

    console.log('\n✅ Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
