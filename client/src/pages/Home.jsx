 import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsApi } from '../services/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Demo data as fallback
  const demoFeaturedProducts = [
    {
      _id: '1',
      name: 'Premium Wireless Headphones',
      price: 299.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      category: 'Electronics',
      rating: 4.8,
      reviews: 245,
      featured: true
    },
    {
      _id: '2',
      name: 'Smart Watch Pro',
      price: 449.99,
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
      category: 'Electronics',
      rating: 4.7,
      reviews: 189,
      featured: true
    },
    {
      _id: '3',
      name: 'Ultra HD Camera',
      price: 1299.99,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
      category: 'Electronics',
      rating: 4.9,
      reviews: 87,
      featured: true
    },
    {
      _id: '4',
      name: 'Leather Backpack',
      price: 159.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
      category: 'Accessories',
      rating: 4.6,
      reviews: 203,
      featured: true
    },
    {
      _id: '5',
      name: 'Running Shoes Pro',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      category: 'Sports',
      rating: 4.7,
      reviews: 312,
      featured: true
    },
    {
      _id: '6',
      name: 'Denim Jeans Classic',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=500',
      category: 'Clothing',
      rating: 4.6,
      reviews: 267,
      featured: true
    },
    {
      _id: '7',
      name: 'Winter Jacket',
      price: 199.99,
      image: 'https://images.unsplash.com/photo-1544022613-e87ca75b784a?w=500',
      category: 'Clothing',
      rating: 4.8,
      reviews: 145,
      featured: true
    },
    {
      _id: '8',
      name: 'Wireless Earbuds',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500',
      category: 'Electronics',
      rating: 4.5,
      reviews: 389,
      featured: true
    }
  ];

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await productsApi.getFeatured();
        if (response.data && response.data.length > 0) {
          setFeaturedProducts(response.data);
        } else {
          setFeaturedProducts(demoFeaturedProducts);
        }
      } catch (error) {
        console.error('Error fetching featured products:', error);
        setFeaturedProducts(demoFeaturedProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const categories = [
    { name: 'Electronics', icon: '📱', count: '120+ Products' },
    { name: 'Clothing', icon: '👕', count: '200+ Products' },
    { name: 'Accessories', icon: '⌚', count: '80+ Products' },
    { name: 'Sports', icon: '⚽', count: '60+ Products' },
    { name: 'Home & Garden', icon: '🏠', count: '90+ Products' },
    { name: 'Books', icon: '📚', count: '40+ Products' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">🔥 Hot Deals - Up to 50% Off</span>
            <h1>
              Discover <span>Premium</span> Products for Your Lifestyle
            </h1>
            <p>
              Shop the latest trends with our curated collection. 
              Quality products, competitive prices, and fast delivery.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary btn-lg">
                Shop Now →
              </Link>
              <Link to="/products?category=Electronics" className="btn btn-outline btn-lg">
                Explore Electronics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Browse our wide range of products</p>
          </div>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link 
                to={`/products?category=${category.name}`} 
                key={category.name}
                className="category-card"
              >
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Handpicked items just for you</p>
          </div>
          
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
          
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/products" className="btn btn-secondary btn-lg">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section">
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '2rem',
            textAlign: 'center' 
          }}>
            <div style={{ padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚚</div>
              <h3>Free Shipping</h3>
              <p style={{ color: 'var(--text-secondary)' }}>On orders over $50</p>
            </div>
            <div style={{ padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛡️</div>
              <h3>Secure Payment</h3>
              <p style={{ color: 'var(--text-secondary)' }}>100% secure checkout</p>
            </div>
            <div style={{ padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>↩️</div>
              <h3>Easy Returns</h3>
              <p style={{ color: 'var(--text-secondary)' }}>30-day return policy</p>
            </div>
            <div style={{ padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</div>
              <h3>24/7 Support</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Dedicated support team</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
