import "./OrdersPage.css";
import { Header } from "../Components/Header/Header";
import { useEffect, useState } from "react";
import axios from "axios";
import { OrderContainer } from "./orderContainer";

export function OrdersPage({ totalItem }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    axios
      .get("/api/orders?expand=products")
      .then((response) => setOrders(response.data));
  }, []);
  return (
    <>
      <title>Orders</title>
      <Header totalItem={totalItem} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          <OrderContainer orders={orders}/>
        </div>
      </div>
    </>
  );
}
