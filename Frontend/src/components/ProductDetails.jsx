import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getProductImage } from '../utils/getProductImage';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch single product by id from backend
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/products/${id}`);
        setProduct(response.data);
        setError('');
      } catch (err) {
        console.error(err);
        setError('Failed to load product details.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-state">Loading product details...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page-container">
        <button className="back-link" onClick={() => navigate('/')}>
          ← Back to Dashboard
        </button>
        <div className="alert alert-error">{error || 'Product not found.'}</div>
      </div>
    );
  }

  const stockStatus = product.inStock !== false && product.quantity > 0;

  return (
    <div className="page-container">
      <button className="back-link" onClick={() => navigate('/')}>
        ← Back to Dashboard
      </button>

      <div className="product-details-card">
        <div className="product-details-image-wrap">
          <img
            src={getProductImage(product.image)}
            alt={product.name}
            className="product-details-image"
            onError={(e) => {
              e.target.src = '/images/placeholder.svg';
            }}
          />
        </div>

        <div className="product-details-info">
          <h2>{product.name}</h2>

          <div className="product-details-tags">
            <span className="product-tag">{product.brand}</span>
            <span className="product-tag">{product.category}</span>
          </div>

          <div className="product-details-price">RS.{product.price}</div>

          {product.discount > 0 && (
            <div className="product-details-discount">
              {product.discount}% discount available
            </div>
          )}

          <div className="product-details-rating">
            Rating: ★ {product.rating} / 5
          </div>

          <p className="product-details-description">
            {product.description || 'No description available for this product.'}
          </p>

          <div className="product-details-stats">
            <div className="detail-stat">
              <div className="detail-stat-label">Quantity</div>
              <div className="detail-stat-value">{product.quantity}</div>
            </div>
            <div className="detail-stat">
              <div className="detail-stat-label">Stock Status</div>
              <div className={`detail-stat-value ${stockStatus ? 'stock-in' : 'stock-out'}`}>
                {stockStatus ? 'In Stock' : 'Out of Stock'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
