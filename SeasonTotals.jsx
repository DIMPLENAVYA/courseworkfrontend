import React, { useState } from 'react';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function SeasonTotals(){
  const [season, setSeason] = useState('');
  const [totals, setTotals] = useState(null);
  const [msg, setMsg] = useState('');

  const fetchTotals = async () => {
    if (!season) { setMsg('Enter season'); return; }
    try {
      const res = await axios.get(`${API}/products/season/${encodeURIComponent(season)}/totals`);
      setTotals(res.data);
      setMsg('');
    } catch (err) {
      const errorText = err?.response?.data?.error || err?.response?.data?.message || err.message;
      setMsg('Error: ' + errorText);
      setTotals(null);
    }
  };

  return (
    <section>
      <h2>Season Totals (Task 2.3)</h2>
      <div>
        <input placeholder="Season (e.g. Winter)" value={season} onChange={e => setSeason(e.target.value)} />
        <button onClick={fetchTotals} style={{ marginLeft: 8 }}>Get Totals</button>
      </div>
      <p style={{ color: 'crimson' }}>{msg}</p>
      {totals && (
        <div style={{ marginTop: 10 }}>
          <div><strong>Season:</strong> {totals.season || season}</div>
          <div><strong>Total Units Sold:</strong> {totals.totalUnitsSold ?? 0}</div>
          <div><strong>Total Returns:</strong> {totals.totalReturns ?? 0}</div>
          <div><strong>Total Revenue:</strong> {totals.totalRevenue ?? 0}</div>
          <div><strong>Products Counted:</strong> {totals.count ?? 0}</div>
        </div>
      )}
    </section>
  );
}
