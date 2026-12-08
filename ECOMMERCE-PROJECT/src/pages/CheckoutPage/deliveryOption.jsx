import dayjs from "dayjs";
import { formatMoney } from "../../assets/utils/formateMoney";
export function DeliveryOption({deliveryOptions,cartItem}) {
  return (
    <>
      {deliveryOptions.map((deliveryOption) => {
        return (
          <div className="delivery-option" key={deliveryOption.id}>
            <input
              type="radio"
              checked={cartItem.deliveryOptionId == deliveryOption.id}
              className="delivery-option-input"
              name={`delivery-option-${deliveryOption.id}`}
            />
            <div>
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
          </div>
        );
      })}
    </>
  );
}
