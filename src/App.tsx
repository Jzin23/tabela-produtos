import './App.css';
import { PrimeReactProvider } from 'primereact/api';
import FilterableProductTable from './components/FilterableProductTable/SearchBar';
import { useEffect, useState } from 'react';

export default function App() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/dados.json")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);



  return (
    <PrimeReactProvider value={{ ripple: true }}>
      <div className="flex justify-content-center mt-8">
        <div className="w-full md:w-8 lg:w-9">
          <FilterableProductTable products={products} />
        </div>
      </div>
    </PrimeReactProvider>
  );
}
