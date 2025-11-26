import React, { useState } from 'react';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function AddProduct(){
  const initial = {
    productCategory: '', productName: '', unitsSold: '', returns: '',
    revenue: '', customerRating: '', stockLevel: '', season: '', trendScore: ''
  };
  const [form, setForm] = useState(initial);
  const [msg, setMsg] = useState('');

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    // basic client-side validation
    if (!form.productCategory || !form.productName || !form.season) {
      setMsg('Please fill Product Category, Product Name and Season.');
      return;
    }

    // convert numeric fields
    const payload = {
      ...form,
      unitsSold: Number(form.unitsSold || 0),
      returns: Number(form.returns || 0),
      revenue: Number(form.revenue || 0),
      customerRating: Number(form.customerRating || 0),
      stockLevel: Number(form.stockLevel || 0),
      trendScore: Number(form.trendScore || 0)
    };

    try {
      const res = await axios.post(`${API}/products`, payload);
      setMsg(`Added product: ${res.data.product.productName}`);
      setForm(initial);
    } catch (err) {
      const errorText = err?.response?.data?.error || err?.response?.data?.message || err.message;
      setMsg('Error: ' + errorText);
    }
  };

  return (
    <section>
      <h2>Add Product (Task 2.1)</h2>
      <form onSubmit={handleSubmit}>
        <div><input name="productCategory" placeholder="Product Category" value={form.productCategory} onChange={handleChange} required/></div>
        <div><input name="productName" placeholder="Product Name" value={form.productName} onChange={handleChange} required/></div>
        <div><input name="unitsSold" placeholder="Units Sold" value={form.unitsSold} onChange={handleChange} type="number"/></div>
        <div><input name="returns" placeholder="Returns" value={form.returns} onChange={handleChange} type="number"/></div>
        <div><input name="revenue" placeholder="Revenue" value={form.revenue} onChange={handleChange} type="number" step="0.01"/></div>
        <div><input name="customerRating" placeholder="Customer Rating" value={form.customerRating} onChange={handleChange} type="number" step="0.1" min="0" max="5"/></div>
        <div><input name="stockLevel" placeholder="Stock Level" value={form.stockLevel} onChange={handleChange} type="number"/></div>
        <div><input name="season" placeholder="Season (e.g. Spring)" value={form.season} onChange={handleChange} required/></div>
        <div><input name="trendScore" placeholder="Trend Score" value={form.trendScore} onChange={handleChange} type="number"/></div>
        <div style={{ marginTop: 8 }}>
          <button type="submit">Add Product</button>
        </div>
      </form>
      <p style={{ color: msg.startsWith('Error') ? 'crimson' : 'green' }}>{msg}</p>
    </section>
  );
}
