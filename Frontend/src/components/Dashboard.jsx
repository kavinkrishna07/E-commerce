import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getProductImage } from '../utils/getProductImage';

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/products');
      setProducts(response.data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to fetch products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/products/${id}`);
      setError('');
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateClick = (id) => {
    navigate('/update', { state: { productId: id } });
  };

  // Navigate to details page when image is clicked
  const handleImageClick = (id) => {
    navigate(`/product/${id}`);
  };

  const truncateDescription = (text) => {
    if (!text) return 'No description available.';
    return text.length > 100 ? text.substring(0, 100) + '...' : text;
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Manage and view all your products</p>
      <div className="page-title-accent"></div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="loading-state">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          No products found. Add some products to see them here!
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product._id}>
              <div
                className="product-card-image-wrap"
                onClick={() => handleImageClick(product._id)}
              >
                <img
                  src={getProductImage(product.image)}
                  alt={product.name}
                  className="product-card-image"
                  onError={(e) => {
                    e.target.src = '/images/placeholder.svg';
                  }}
                />
              </div>

              <div className="product-card-body">
                <h3 className="product-card-name">{product.name}</h3>

                <div className="product-card-meta">
                  <span className="product-tag">{product.brand}</span>
                  <span className="product-tag">{product.category}</span>
                </div>

                <div className="product-card-price-row">
                  <span className="product-card-price">RS.{product.price}</span>
                  <span className="product-card-rating">{product.rating}</span>
                </div>

                {product.discount > 0 && (
                  <div className="product-card-discount">
                    {product.discount}% OFF
                  </div>
                )}

                <p className="product-card-description">
                  {truncateDescription(product.description)}
                </p>

                <div className="product-card-actions">
                  <button
                    className="btn btn-gold"
                    onClick={() => handleUpdateClick(product._id)}
                  >
                    Update
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(product._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
