import { useEffect, useState } from 'react';
import { getProducts } from './api';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';

  function App() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };
  
  useEffect(() => {
    (async () => {
      const res = await getProducts();
      setProducts(res.data);
    })();
  }, []);


  return (
    <div style={{ maxWidth: '700px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Product Manager</h1>
      <ProductForm onProductAdded={fetchProducts} />
      <ProductList products={products} onRefresh={fetchProducts} />
    </div>
  );
  }

export default App;