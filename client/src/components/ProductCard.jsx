import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {product.featured && (
          <span className="product-badge">Featured</span>
        )}
        <div className="product-actions">
          <button className="product-action-btn" title="Quick View">👁️</button>
          <button className="product-action-btn" title="Add to Wishlist">❤️</button>
        </div>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.name}</h3>
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <span key={i} style={{ color: i < Math.round(product.rating) ? '#ffc107' : '#555' }}>★</span>
            ))}
          </div>
          <span className="rating-count">({product.reviews})</span>
        </div>
        <div className="product-price">
          <span className="price">${product.price.toFixed(2)}</span>
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            🛒 Add
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
