import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsApi } from '../services/api';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await productsApi.getById(id);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
        // Demo product
        setProduct({
          _id: id,
          name: 'Premium Wireless Headphones',
          price: 299.99,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
          description: 'Experience unparalleled audio quality with our premium wireless headphones. Featuring advanced noise cancellation technology, these headphones deliver crystal-clear sound whether you are commuting, working, or relaxing at home. The ergonomic design ensures comfort for extended listening sessions, while the 30-hour battery life keeps you entertained all day long. With intuitive touch controls and seamless Bluetooth connectivity, these headphones represent the perfect blend of style, comfort, and performance.',
          category: 'Electronics',
          stock: 50,
          rating: 4.8,
          reviews: 245,
          featured: true
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  if (loading) {
    return (
      <div className="loading" style={{ minHeight: '60vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Product Not Found</h2>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to Products
        </Link>
      </div>
    );
  }

  const images = [
    product.image,
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500',
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500'
  ];

  return (
    <div className="product-details">
      <div className="container">
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/products" style={{ color: 'var(--text-secondary)' }}>
            ← Back to Products
          </Link>
        </div>

        <div className="product-details-grid">
          {/* Product Gallery */}
          <div className="product-gallery">
            <div className="main-image">
              <img src={images[selectedImage]} alt={product.name} />
            </div>
            <div className="thumbnail-list">
              {images.map((img, index) => (
                <div
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-details-info">
            <span className="product-category">{product.category}</span>
            <h1>{product.name}</h1>
            
            <div className="product-meta">
              <div className="product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ color: i < Math.round(product.rating) ? '#ffc107' : '#555' }}>★</span>
                  ))}
                </div>
                <span className="rating-count">({product.reviews} reviews)</span>
              </div>
              <span>|</span>
              <span>Category: {product.category}</span>
            </div>

            <div className="product-price-large">${product.price?.toFixed(2)}</div>

            <p className="product-description">{product.description}</p>

            <div className="product-options">
              <div className="option-group">
                <span className="option-label">Quantity</span>
                <div className="quantity-selector">
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      −
                    </button>
                    <span className="quantity-value">{quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className={`stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
              {product.stock > 0 ? (
                <>✓ In Stock ({product.stock} available)</>
              ) : (
                <>✕ Out of Stock</>
              )}
            </div>

            <div className="action-buttons">
              <button
                className="btn btn-primary btn-lg"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                🛒 Add to Cart
              </button>
              <button className="btn btn-secondary btn-lg">
                ❤️ Add to Wishlist
              </button>
            </div>

            {/* Additional Info */}
            <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>SKU</span>
                  <p>PRD-{product._id}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>Category</span>
                  <p>{product.category}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>Tags</span>
                  <p>Electronics, Audio, Wireless</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="section">
          <div className="section-header">
            <h2>Related Products</h2>
            <p>You might also like these</p>
          </div>
          <div className="products-grid">
            {[1, 2, 3, 4].map((item) => (
              <Link to="/products" key={item} className="product-card">
                <div className="product-image">
                  <img 
                    src={`https://images.unsplash.com/photo-15${item}5740420928-5e560c06d30e?w=500`.replace('15', `15${item}`)} 
                    alt="Related Product" 
                  />
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-title">Related Product {item}</h3>
                  <div className="product-price">
                    <span className="price">${(99.99 + item * 50).toFixed(2)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetails;
