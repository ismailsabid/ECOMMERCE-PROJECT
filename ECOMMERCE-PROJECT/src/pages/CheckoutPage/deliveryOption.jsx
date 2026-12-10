import dayjs from "dayjs";
import axios from "axios";
import { formatMoney } from "../../assets/utils/formateMoney";
export function DeliveryOption({ deliveryOptions, cartItem,loadCart,loadPaymentSummary}) {
  const updateDeliveryOption = async (optionid) => {
          await axios.put(`/api/cart-items/${cartItem.productId}`, {
            deliveryOptionId: optionid
          });
          await loadCart();
          await loadPaymentSummary();
        };
  return (
    <>
      {deliveryOptions.map((deliveryOption) => {
        return (
          <label
            className="delivery-option"
            key={deliveryOption.id}
            htmlFor={`delivery-option-${cartItem.productId}-${deliveryOption.id}`}
          >
            <input
              id={`delivery-option-${cartItem.productId}-${deliveryOption.id}`}
              type="radio"
              checked={cartItem.deliveryOptionId == deliveryOption.id}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
              onClick={() => updateDeliveryOption(deliveryOption.id)}
            />
            <div onClick={() => updateDeliveryOption(deliveryOption.id)}>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd, MMM YY",
                )}
              </div>
              <div className="delivery-option-price">
                {deliveryOption.priceCents == 0
                  ? "Free Shipping"
                  : `$${formatMoney(deliveryOption.priceCents)}- Shipping`}
              </div>
            </div>
          </label>
        );
      })}
    </>
  );
}
