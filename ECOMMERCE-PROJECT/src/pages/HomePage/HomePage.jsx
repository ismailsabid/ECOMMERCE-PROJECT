import "./HomePage.css";
import { Header } from "../Components/Header/Header";
import { useState, useEffect } from "react";
import axios from "axios";
import { ProductContainer } from "./ProductContainer";

export function HomePage({totalItem ,loadCart}) {
  const [products, setProducts] = useState([]);
  

  useEffect(() => {
    const loadHomeProduct=async ()=>{
      let response=await axios.get('/api/products');
      setProducts(response.data);
    }
    loadHomeProduct();
  }, []);

  return (
    <>
      <Header  totalItem={totalItem} />

      <div className="home-page">
        <div className="products-grid">
          <ProductContainer products={products} loadCart={loadCart}/>
        </div>
      </div>
    </>
  );
}
