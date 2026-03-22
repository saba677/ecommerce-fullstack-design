import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { productsApi, ordersApi } from '../services/api';

const Admin = () => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    description: '',
    category: 'Electronics',
    stock: '',
    featured: false
  });

  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      fetchData();
    }
  }, [isAuthenticated, isAdmin]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [productsRes, ordersRes] = await Promise.all([
        productsApi.getAll({ limit: 100 }),
        ordersApi.getAll()
      ]);
      setProducts(productsRes.data.products || []);
      setOrders(ordersRes.data.orders || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      // Demo data
      setProducts([
        { _id: '1', name: 'Premium Wireless Headphones', price: 299.99, category: 'Electronics', stock: 50, featured: true },
        { _id: '2', name: 'Smart Watch Pro', price: 449.99, category: 'Electronics', stock: 35, featured: true },
        { _id: '3', name: 'Ultra HD Camera', price: 1299.99, category: 'Electronics', stock: 20, featured: true }
      ]);
      setOrders([
        { _id: 'ORD001', user: { name: 'John Doe' }, totalPrice: 299.99, status: 'pending', createdAt: new Date().toISOString() },
        { _id: 'ORD002', user: { name: 'Jane Smith' }, totalPrice: 449.99, status: 'processing', createdAt: new Date().toISOString() }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock)
      };

      if (editingProduct) {
        await productsApi.update(editingProduct._id, productData);
      } else {
        await productsApi.create(productData);
      }

      setShowModal(false);
      setEditingProduct(null);
      setFormData({
        name: '',
        price: '',
        image: '',
        description: '',
        category: 'Electronics',
        stock: '',
        featured: false
      });
      fetchData();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      image: product.image,
      description: product.description,
      category: product.category,
      stock: product.stock,
      featured: product.featured
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productsApi.delete(id);
        fetchData();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Failed to delete product');
      }
    }
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (!isAdmin) {
    return <Navigate to="/" />;
  }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          Shop<span>Easy</span> Admin
        </div>
        <nav className="admin-nav">
          <a 
            href="#" 
            className={activeTab === 'products' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setActiveTab('products'); }}
          >
            📦 Products
          </a>
          <a 
            href="#"
            className={activeTab === 'orders' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setActiveTab('orders'); }}
          >
            📋 Orders
          </a>
          <a href="#">📊 Dashboard</a>
          <a href="#">⚙️ Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-content">
        <div className="admin-header">
          <h1>{activeTab === 'products' ? 'Products Management' : 'Orders Management'}</h1>
          {activeTab === 'products' && (
            <button 
              className="btn btn-primary"
              onClick={() => {
                setEditingProduct(null);
                setFormData({
                  name: '',
                  price: '',
                  image: '',
                  description: '',
                  category: 'Electronics',
                  stock: '',
                  featured: false
                });
                setShowModal(true);
              }}
            >
              + Add Product
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="admin-stats">
          <div className="stat-card">
            <h3>Total Products</h3>
            <div className="value">{products.length}</div>
          </div>
          <div className="stat-card">
            <h3>Total Orders</h3>
            <div className="value">{orders.length}</div>
          </div>
          <div className="stat-card">
            <h3>Pending Orders</h3>
            <div className="value">{orders.filter(o => o.status === 'pending').length}</div>
          </div>
          <div className="stat-card">
            <h3>Revenue</h3>
            <div className="value">${orders.reduce((sum, o) => sum + o.totalPrice, 0).toFixed(2)}</div>
          </div>
        </div>

        {/* Products Table */}
        {activeTab === 'products' && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img 
                          src={product.image} 
                          alt={product.name}
                          style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }}
                        />
                        <span style={{ fontWeight: '500' }}>{product.name}</span>
                      </div>
                    </td>
                    <td>{product.category}</td>
                    <td>${product.price?.toFixed(2)}</td>
                    <td>{product.stock}</td>
                    <td>{product.featured ? '✓ Yes' : 'No'}</td>
                    <td>
                      <button 
                        className="btn btn-sm btn-secondary"
                        onClick={() => handleEdit(product)}
                        style={{ marginRight: '0.5rem' }}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-sm btn-outline"
                        onClick={() => handleDelete(product._id)}
                        style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Orders Table */}
        {activeTab === 'orders' && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id}</td>
                    <td>{order.user?.name || 'Unknown'}</td>
                    <td>${order.totalPrice?.toFixed(2)}</td>
                    <td>
                      <span style={{ 
                        padding: '0.25rem 0.75rem',
                        borderRadius: '12px',
                        background: order.status === 'pending' ? 'var(--warning)' : 
                                   order.status === 'processing' ? 'var(--accent)' :
                                   order.status === 'delivered' ? 'var(--success)' : 'var(--text-secondary)',
                        color: 'white',
                        fontSize: '0.85rem'
                      }}>
                        {order.status}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-sm btn-secondary">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'var(--surface)',
            padding: '2rem',
            borderRadius: 'var(--radius-lg)',
            width: '90%',
            maxWidth: '500px',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ marginBottom: '1.5rem' }}>
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  step="0.01"
                  required
                />
              </div>
              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Sports">Sports</option>
                  <option value="Home & Garden">Home & Garden</option>
                  <option value="Books">Books</option>
                </select>
              </div>
              <div className="form-group">
                <label>Stock</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleInputChange}
                  />
                  Featured Product
                </label>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  {editingProduct ? 'Update' : 'Create'}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
