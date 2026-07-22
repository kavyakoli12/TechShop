const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();

connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    
    // Create Default Admin User
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@techshop.com',
      password: hashedPassword,
      role: 'admin'
    });

    // Tech Product Catalog
    const products = [
      {
        name: 'Wireless Noise-Cancelling Headphones',
        description: 'Immersive sound experience with active noise cancellation and 30-hour battery life.',
        price: 299.99,
        category: 'Audio',
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1080&auto=format&fit=crop',
        ratings: 4.8,
        numReviews: 24
      },
      {
        name: 'Ultra-Slim Developer Laptop 15"',
        description: 'High-performance laptop featuring a 14-core processor, 32GB RAM, and vibrant 4K OLED display.',
        price: 1499.99,
        category: 'Laptops',
        stock: 10,
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1080&auto=format&fit=crop',
        ratings: 4.9,
        numReviews: 38
      },
      {
        name: 'RGB Mechanical Gaming Keyboard',
        description: 'Tactile mechanical switches with per-key customizable RGB backlighting and aluminum body.',
        price: 129.50,
        category: 'Peripherals',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=1080&auto=format&fit=crop',
        ratings: 4.6,
        numReviews: 42
      },
      {
        name: 'Ergonomic Precision Wireless Mouse',
        description: 'Designed for comfort and precision with multi-device switching and high-DPI optical sensor.',
        price: 79.99,
        category: 'Peripherals',
        stock: 40,
        imageUrl: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1080&auto=format&fit=crop',
        ratings: 4.7,
        numReviews: 19
      },
      {
        name: '4K Ultra-HD Curved Monitor 32"',
        description: 'Seamless viewing experience with 144Hz refresh rate, HDR 400 support, and minimal bezels.',
        price: 449.00,
        category: 'Monitors',
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1080&auto=format&fit=crop',
        ratings: 4.5,
        numReviews: 15
      },
      {
        name: 'Smart AI Speaker Hub',
        description: 'Voice-controlled smart speaker with high-fidelity audio and integrated home automation controls.',
        price: 99.99,
        category: 'Smart Home',
        stock: 30,
        imageUrl: 'https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=1080&auto=format&fit=crop',
        ratings: 4.3,
        numReviews: 29
      }
    ];

    await Product.insertMany(products);
    
    console.log('✅ Tech Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error with data import: ${error.message}`);
    process.exit(1);
  }
};

importData();