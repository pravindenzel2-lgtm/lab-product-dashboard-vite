import { useState } from 'react';
import Button from '@mui/material/Button';
import ProductList from './components/ProductList';
import './App.css';

const initialProducts = [
  { id: 1, name: 'Laptop', price: '$999', inStock: true },
  { id: 2, name: 'Phone', price: '$699', inStock: false },
  { id: 3, name: 'Tablet', price: '$499', inStock: true },
];

const App = () => {
  const [products, setProducts] = useState(initialProducts);
  const [filter, setFilter] = useState('all');

  const filteredProducts = products.filter((product) => {
    if (filter === 'inStock') return product.inStock;
    if (filter === 'outOfStock') return !product.inStock;
    return true;
  });

  const removeProduct = (id) => {
    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id)
    );
  };

  return (
    <main className="dashboard">
      <h1 id="header">Product Dashboard</h1>

      <div className="filters">
        <Button variant="contained" onClick={() => setFilter('all')}>
          All Products
        </Button>
        <Button variant="contained" onClick={() => setFilter('inStock')}>
          In Stock
        </Button>
        <Button variant="contained" onClick={() => setFilter('outOfStock')}>
          Out of Stock
        </Button>
      </div>

      <ProductList
        products={filteredProducts}
        onRemove={removeProduct}
      />
    </main>
  );
};

export default App;
