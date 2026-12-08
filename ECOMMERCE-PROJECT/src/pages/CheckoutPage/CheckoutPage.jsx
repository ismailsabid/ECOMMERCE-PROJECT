import { useEffect, useState } from "react";
import "./checkout-header.css";
import "./checkout.css";
import axios from "axios";
import { PaymentSummary } from "./paymentSummary";
import { OrderSummary } from "./orderSummary";
import { CheckoutHeader } from "./CheckoutHeader";

export function CheckoutPage({ cart, totalItem }) {
  const [payment, setPayment] = useState({});
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  useEffect(() => {
    axios.get("/api/payment-summary").then((response) => {
      setPayment(response.data);
    });
    axios
      .get("/api/delivery-options?expand=estimatedDeliveryTime")
      .then((response) => {
        setDeliveryOptions(response.data);
      });
  }, []);
  // BUG:::without this part the page briefly appears and then desappears.
  if (!payment.totalItems || !deliveryOptions.length) {
    return <div>Loading...</div>;
  }
  return (
    <>
      <title>checkout</title>
      <CheckoutHeader totalItem={totalItem}/>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} />
          <PaymentSummary payment={payment}/>
        </div>
      </div>
    </>
  );
}
