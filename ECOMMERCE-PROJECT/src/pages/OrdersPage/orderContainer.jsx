import dayjs from "dayjs";
import { formatMoney } from "../../assets/utils/formateMoney";
import { OrderDetails } from "./orderDetails";
export function OrderContainer({ orders }) {
  return (
    <>
      {orders.map((order) => {
        return (
          <div className="order-container" key={order.id}>
            <div className="order-header">
              <div className="order-header-left-section">
                <div className="order-date">
                  <div className="order-header-label">Order Placed:</div>
                  <div>{dayjs(order.orderTimeMs).format("MMMM DD")}</div>
                </div>
                <div className="order-total">
                  <div className="order-header-label">Total:</div>
                  <div>${formatMoney(order.totalCostCents)}</div>
                </div>
              </div>

              <div className="order-header-right-section">
                <div className="order-header-label">Order ID:</div>
                <div>{order.id}</div>
              </div>
            </div>

            <div className="order-details-grid">
              <OrderDetails order={order} />
            </div>
          </div>
        );
      })}
    </>
  );
}
