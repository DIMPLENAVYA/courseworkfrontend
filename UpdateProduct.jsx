import React, { useState } from 'react';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';



export default function UpdateProduct(){
  const [productName, setProductName] = useState('');
  const [updates, setUpdates] = useState({});
  const [msg, setMsg] = useState('');

  const handleChange = e => setUpdates(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!productName) { setMsg('Enter existing product name to update'); return; }

    // convert numeric if present
    const body = { ...updates };
    ['unitsSold','returns','revenue','customerRating','stockLevel','trendScore'].forEach(k => {
      if (body[k] !== undefined) body[k] = Number(body[k]);
    });

    try {
      const res = await axios.put(`${API}/products/${encodeURIComponent(productName)}`, body);
      setMsg(`Updated: ${res.data.product.productName}`);
      setProductName('');
      setUpdates({});
    } catch (err) {
      const errorText = err?.response?.data?.message || err?.response?.data?.error || err.message;
      setMsg('Error: ' + errorText);
    }
  };

  return (
    <section>
      <h2>Update Product (Task 2.2)</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input placeholder="Existing Product Name (to locate)" value={productName} onChange={e=>setProductName(e.target.value)} required/>
        </div>
        <p style={{ fontSize: 13 }}>Only fill fields you want to change:</p>
        <div><input name="productCategory" placeholder="Product Category" onChange={handleChange}/></div>
        <div><input name="productName" placeholder="New Product Name" onChange={handleChange}/></div>
        <div><input name="unitsSold" placeholder="Units Sold" onChange={handleChange} type="number"/></div>
        <div><input name="returns" placeholder="Returns" onChange={handleChange} type="number"/></div>
        <div><input name="revenue" placeholder="Revenue" onChange={handleChange} type="number" step="0.01"/></div>
        <div><input name="customerRating" placeholder="Customer Rating" onChange={handleChange} type="number" step="0.1"/></div>
        <div><input name="stockLevel" placeholder="Stock Level" onChange={handleChange} type="number"/></div>
        <div><input name="season" placeholder="Season" onChange={handleChange}/></div>
        <div><input name="trendScore" placeholder="Trend Score" onChange={handleChange} type="number"/></div>
        <div style={{ marginTop: 8 }}>
          <button type="submit">Update Product</button>
        </div>
      </form>
      <p style={{ color: msg.startsWith('Error') ? 'crimson' : 'green' }}>{msg}</p>
    </section>
  );
}
