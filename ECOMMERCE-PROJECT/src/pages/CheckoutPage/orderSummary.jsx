import dayjs from "dayjs";

import { DeliveryOption } from "./deliveryOption";
import { CartItemDetails } from "./CartItemDetails";
export function OrderSummary({ cart, deliveryOptions,loadCart ,loadPaymentSummary}) {
  return (
    <div className="order-summary">
      {cart.map((cartItem) => {
        const selectedDeliveryOption = deliveryOptions.find(
          (deliveryOption) => cartItem.deliveryOptionId == deliveryOption.id,
        );
        return (
          <div className="cart-item-container" key={cartItem.productId}>
            <div className="delivery-date">
              Delivery date:{" "}
              {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format(
                "dddd, MMM YY",
              )}
            </div>

            <div className="cart-item-details-grid">
              <img className="product-image" src={cartItem.product.image} />

              <CartItemDetails cartItem={cartItem} loadCart={loadCart} loadPaymentSummary={loadPaymentSummary}/>

              <div className="delivery-options">
                <div className="delivery-options-title">
                  Choose a delivery option:
                </div>

                <DeliveryOption cartItem={cartItem} deliveryOptions={deliveryOptions}  loadCart={loadCart} loadPaymentSummary={loadPaymentSummary}/>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
