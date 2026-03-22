import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              Shop<span>Easy</span>
            </Link>
            <p>
              Your one-stop destination for premium products. We deliver quality 
              products directly to your doorstep with the best shopping experience.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="LinkedIn">💼</a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/login">Login</Link>
          </div>

          <div className="footer-links">
            <h4>Categories</h4>
            <Link to="/products?category=Electronics">Electronics</Link>
            <Link to="/products?category=Clothing">Clothing</Link>
            <Link to="/products?category=Accessories">Accessories</Link>
            <Link to="/products?category=Home & Garden">Home & Garden</Link>
          </div>

          <div className="footer-links">
            <h4>Contact Us</h4>
            <a href="mailto:support@shopeasy.com">support@shopeasy.com</a>
            <a href="tel:+1234567890">+1 234 567 890</a>
            <p>123 Commerce Street</p>
            <p>New York, NY 10001</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ShopEasy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
