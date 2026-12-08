import "./HomePage.css";
import { Header } from "../Components/Header/Header";
import { useState, useEffect } from "react";
import axios from "axios";
import { ProductContainer } from "./ProductContainer";

export function HomePage({totalItem}) {
  const [products, setProducts] = useState([]);
  

  useEffect(() => {
    axios.get("http://localhost:3000/api/products").then((response) => {
      setProducts(response.data);
    });
    
  }, []);

  return (
    <>
      <Header  totalItem={totalItem} />

      <div className="home-page">
        <div className="products-grid">
          <ProductContainer products={products}/>
        </div>
      </div>
    </>
  );
}
