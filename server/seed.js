const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

const products = [
  {
    name: 'Premium Wireless Headphones',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    description: 'High-quality wireless headphones with noise cancellation, 30-hour battery life, and premium sound quality.',
    category: 'Electronics',
    stock: 50,
    featured: true,
    rating: 4.8,
    reviews: 245
  },
  {
    name: 'Smart Watch Pro',
    price: 449.99,
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
    description: 'Advanced smartwatch with health monitoring, GPS, and 7-day battery life. Water resistant to 50m.',
    category: 'Electronics',
    stock: 35,
    featured: true,
    rating: 4.7,
    reviews: 189
  },
  {
    name: 'Ultra HD Camera',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    description: 'Professional 4K camera with 45MP sensor, advanced autofocus, and 4K video recording.',
    category: 'Electronics',
    stock: 20,
    featured: true,
    rating: 4.9,
    reviews: 87
  },
  {
    name: 'Designer Sunglasses',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
    description: 'Premium polarized sunglasses with UV400 protection. Stylish design for any occasion.',
    category: 'Accessories',
    stock: 100,
    featured: false,
    rating: 4.5,
    reviews: 156
  },
  {
    name: 'Leather Backpack',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    description: 'Genuine leather backpack with laptop compartment. Perfect for work and travel.',
    category: 'Accessories',
    stock: 45,
    featured: true,
    rating: 4.6,
    reviews: 203
  },
  {
    name: 'Running Shoes Pro',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    description: 'Lightweight running shoes with responsive cushioning. Ideal for marathons and daily runs.',
    category: 'Sports',
    stock: 80,
    featured: true,
    rating: 4.7,
    reviews: 312
  },
  {
    name: 'Yoga Mat Premium',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    description: 'Extra thick yoga mat with non-slip surface. Eco-friendly materials.',
    category: 'Sports',
    stock: 120,
    featured: false,
    rating: 4.4,
    reviews: 178
  },
  {
    name: 'Fitness Tracker Band',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500',
    description: 'Slim fitness tracker with heart rate monitor, sleep tracking, and 10-day battery.',
    category: 'Electronics',
    stock: 60,
    featured: false,
    rating: 4.3,
    reviews: 94
  },
  {
    name: 'Cotton T-Shirt Pack',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    description: 'Pack of 3 premium cotton t-shirts. Comfortable fit and durable quality.',
    category: 'Clothing',
    stock: 200,
    featured: false,
    rating: 4.5,
    reviews: 421
  },
  {
    name: 'Denim Jeans Classic',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=500',
    description: 'Classic fit denim jeans with stretch comfort. Timeless style for any occasion.',
    category: 'Clothing',
    stock: 75,
    featured: true,
    rating: 4.6,
    reviews: 267
  },
  {
    name: 'Winter Jacket',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500',
    description: 'Warm winter jacket with water-resistant outer. Perfect for cold weather.',
    category: 'Clothing',
    stock: 40,
    featured: true,
    rating: 4.8,
    reviews: 145
  },
  {
    name: 'Indoor Plant Set',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500',
    description: 'Set of 3 easy-care indoor plants with decorative pots. Perfect for home decor.',
    category: 'Home & Garden',
    stock: 55,
    featured: false,
    rating: 4.4,
    reviews: 89
  },
  {
    name: 'Smart LED Bulbs',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=500',
    description: 'Pack of 4 smart LED bulbs with app control. RGB colors and dimmable.',
    category: 'Electronics',
    stock: 90,
    featured: false,
    rating: 4.2,
    reviews: 167
  },
  {
    name: 'Coffee Maker Deluxe',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    description: 'Programmable coffee maker with thermal carafe. Brews perfect coffee every time.',
    category: 'Home & Garden',
    stock: 30,
    featured: true,
    rating: 4.6,
    reviews: 234
  },
  {
    name: 'Programming Book Bundle',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500',
    description: 'Collection of 5 essential programming books. Learn Python, JavaScript, and more.',
    category: 'Books',
    stock: 25,
    featured: false,
    rating: 4.7,
    reviews: 56
  },
  {
    name: 'Wireless Earbuds',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500',
    description: 'True wireless earbuds with active noise cancellation. 8-hour playtime with charging case.',
    category: 'Electronics',
    stock: 70,
    featured: true,
    rating: 4.5,
    reviews: 389
  }
];

const adminUser = {
  name: 'Admin User',
  email: 'admin@ecommerce.com',
  password: 'admin123',
  role: 'admin'
};

const seedDatabase = async () => {
  try {
await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️ Cleared existing data');

    // Insert products
    await Product.insertMany(products);
    console.log(`✅ Inserted ${products.length} products`);

    // Create admin user
    await User.create(adminUser);
    console.log('✅ Created admin user (admin@ecommerce.com / admin123)');

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
