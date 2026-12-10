import { useEffect, useState } from "react";
import "./checkout-header.css";
import "./checkout.css";
import axios from "axios";
import { PaymentSummary } from "./paymentSummary";
import { OrderSummary } from "./orderSummary";
import { CheckoutHeader } from "./CheckoutHeader";

export function CheckoutPage({ cart, totalItem ,loadCart}) {
  const [payment, setPayment] = useState(null);
  const [deliveryOptions, setDeliveryOptions] = useState(null);
  const loadPaymentSummary=async()=>{
      let response=await axios.get('/api/payment-summary');
      setPayment(response.data);
    }
  const loadDeliveryOptions=async()=>{
      let response=await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
      setDeliveryOptions(response.data);
    }
  useEffect(() => {
    
    
    loadPaymentSummary();
    loadDeliveryOptions();
    
  }, [cart]);
  // BUG:::without this part the page briefly appears and then desappears.
  if (payment === null || deliveryOptions === null) {
    return <div>Loading...</div>;
  }
  return (
    <>
      <title>checkout</title>
      <CheckoutHeader totalItem={totalItem}/>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} loadPaymentSummary={loadPaymentSummary}/>
          <PaymentSummary payment={payment} />
        </div>
      </div>
    </>
  );
}
