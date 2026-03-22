import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsApi } from '../services/api';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    totalPages: 1,
    currentPage: 1,
    total: 0
  });

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || 'All',
    sort: searchParams.get('sort') || 'newest',
    page: parseInt(searchParams.get('page')) || 1
  });

  // Demo data as fallback
  const demoProducts = [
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
      name: 'Designer Sunglasses',
      price: 189.99,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
      category: 'Accessories',
      rating: 4.5,
      reviews: 156
    },
    {
      _id: '5',
      name: 'Leather Backpack',
      price: 159.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
      category: 'Accessories',
      rating: 4.6,
      reviews: 203,
      featured: true
    },
    {
      _id: '6',
      name: 'Running Shoes Pro',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      category: 'Sports',
      rating: 4.7,
      reviews: 312,
      featured: true
    },
    {
      _id: '7',
      name: 'Yoga Mat Premium',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
      category: 'Sports',
      rating: 4.4,
      reviews: 178
    },
    {
      _id: '8',
      name: 'Fitness Tracker Band',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500',
      category: 'Electronics',
      rating: 4.3,
      reviews: 94
    }
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {
          search: filters.search || undefined,
          category: filters.category !== 'All' ? filters.category : undefined,
          sort: filters.sort,
          page: filters.page,
          limit: 12
        };
        
        const response = await productsApi.getAll(params);
        if (response.data && response.data.products && response.data.products.length > 0) {
          setProducts(response.data.products);
          setPagination({
            totalPages: response.data.totalPages,
            currentPage: response.data.currentPage,
            total: response.data.total
          });
        } else {
          // Use demo data if API returns empty
          setProducts(demoProducts);
          setPagination({ totalPages: 1, currentPage: 1, total: demoProducts.length });
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        // Use demo data on error
        setProducts(demoProducts);
        setPagination({ totalPages: 1, currentPage: 1, total: demoProducts.length });
      } finally {
        setLoading(false);
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await productsApi.getCategories();
        setCategories(['All', ...response.data]);
      } catch (error) {
        setCategories(['All', 'Electronics', 'Clothing', 'Accessories', 'Sports', 'Home & Garden', 'Books']);
      }
    };

    fetchProducts();
    fetchCategories();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    if (key !== 'page') {
      newFilters.page = 1;
    }
    setFilters(newFilters);
    
    // Update URL
    const params = new URLSearchParams();
    if (newFilters.search) params.set('search', newFilters.search);
    if (newFilters.category !== 'All') params.set('category', newFilters.category);
    if (newFilters.sort !== 'newest') params.set('sort', newFilters.sort);
    if (newFilters.page > 1) params.set('page', newFilters.page.toString());
    setSearchParams(params);
  };

  return (
    <div className="products-page">
      <div className="container" style={{ padding: '2rem 20px' }}>
        <div className="section-header">
          <h2>All Products</h2>
          <p>Browse our complete collection</p>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            style={{ flex: '1', minWidth: '200px' }}
          />
          
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          
          <select
            value={filters.sort}
            onChange={(e) => handleFilterChange('sort', e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name_asc">Name: A-Z</option>
            <option value="name_desc">Name: Z-A</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3>No Products Found</h3>
            <p>Try adjusting your filters or search terms</p>
          </div>
        ) : (
          <>
            <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
              Showing {products.length} of {pagination.total} products
            </p>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="pagination">
            <button
              disabled={pagination.currentPage === 1}
              onClick={() => handleFilterChange('page', filters.page - 1)}
            >
              ←
            </button>
            {[...Array(pagination.totalPages)].map((_, i) => (
              <button
                key={i + 1}
                className={pagination.currentPage === i + 1 ? 'active' : ''}
                onClick={() => handleFilterChange('page', i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={pagination.currentPage === pagination.totalPages}
              onClick={() => handleFilterChange('page', filters.page + 1)}
            >
              →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
