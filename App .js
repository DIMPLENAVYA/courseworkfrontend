import React from 'react';
import AddProduct from './components/AddProduct';
import UpdateProduct from './components/UpdateProduct';
import SeasonTotals from './components/SeasonTotals';

function App(){
  return (
    <div style={{ maxWidth: 900, margin: 'auto', padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Fashion Shop — Admin UI</h1>
      <AddProduct />
      <hr />
      <UpdateProduct />
      <hr />
      <SeasonTotals />
    </div>
  );
}

export default App;
