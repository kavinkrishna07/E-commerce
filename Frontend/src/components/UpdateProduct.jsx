import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

function UpdateProduct() {
  const location = useLocation();
  const [productId, setProductId] = useState('');
  const [jsonContent, setJsonContent] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loadingFetch, setLoadingFetch] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);

  useEffect(() => {
    if (location.state && location.state.productId) {
      setProductId(location.state.productId);
    }
  }, [location.state]);

  const handleFetchProduct = async (e) => {
    e?.preventDefault();
    if (!productId.trim()) {
      setMessage({ text: 'Please enter a valid product id', type: 'error' });
      return;
    }

    setLoadingFetch(true);
    setMessage({ text: '', type: '' });
    setJsonContent('');

    try {
      const response = await axios.get(`http://localhost:5000/products/${productId}`);
      if (!response.data) {
        setMessage({ text: 'Product not found', type: 'error' });
      } else {
        setJsonContent(JSON.stringify(response.data, null, 2));
        setMessage({ text: 'The product fetched successfully', type: 'success' });
      }
    } catch (err) {
      console.error(err);
      setMessage({
        text: 'Failed to fetch product: ' + (err.response?.data?.message || err.message),
        type: 'error'
      });
    } finally {
      setLoadingFetch(false);
    }
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    if (!productId.trim()) {
      setMessage({ text: 'No product id specified', type: 'error' });
      return;
    }
    if (!jsonContent.trim()) {
      setMessage({ text: 'JSON content cannot be empty', type: 'error' });
      return;
    }

    setLoadingUpdate(true);
    setMessage({ text: '', type: '' });

    let parsedJson;
    try {
      parsedJson = JSON.parse(jsonContent);
    } catch (err) {
      setMessage({ text: 'Invalid JSON format: ' + err.message, type: 'error' });
      setLoadingUpdate(false);
      return;
    }

    const { _id, __v, ...updateData } = parsedJson;

    try {
      await axios.put(`http://localhost:5000/products/${productId}`, updateData);
      setMessage({ text: 'Product updated successfully!', type: 'success' });
    } catch (err) {
      console.error(err);
      setMessage({
        text: 'Failed to update product: ' + (err.response?.data?.message || err.message),
        type: 'error'
      });
    } finally {
      setLoadingUpdate(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Update Product</h1>
      <p className="page-subtitle">Fetch a product by ID and update its JSON data</p>
      <div className="page-title-accent"></div>

      {message.text && (
        <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>
          {message.text}
        </div>
      )}

      <div className="form-card">
        <form onSubmit={handleFetchProduct}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="productId">Product ID</label>
              <input
                type="text"
                id="productId"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                placeholder="Enter MongoDB product ID"
                required
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-gold" disabled={loadingFetch}>
              {loadingFetch ? 'Fetching...' : 'Fetch Product'}
            </button>
          </div>
        </form>

        {jsonContent && (
          <>
            <hr className="form-section-divider" />
            <form onSubmit={handleUpdateProduct}>
              <div className="form-group form-group-full">
                <label htmlFor="jsonContent">Product JSON</label>
                <textarea
                  id="jsonContent"
                  className="json-textarea"
                  value={jsonContent}
                  onChange={(e) => setJsonContent(e.target.value)}
                  required
                ></textarea>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-gold" disabled={loadingUpdate}>
                  {loadingUpdate ? 'Updating...' : 'Update Product'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default UpdateProduct;
