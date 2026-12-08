import "./OrdersPage.css";
import { Header } from "../Components/Header/Header";
import { Link } from "react-router";
import { useEffect, useState, Fragment } from "react";
import axios from "axios";
import dayjs from "dayjs";
import { formatMoney } from "../../assets/utils/formateMoney";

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
                  {order.products.map((orderProducts) => {
                    return (
                      <Fragment key={orderProducts.product.id}> 
                      {/* when looping through an iterable and returning element u have to give each element a unique key */}
                        <div className="product-image-container">
                          <img src={orderProducts.product.image}/>
                        </div>

                        <div className="product-details">
                          <div className="product-name" key={orderProducts.product.keywords}>
                            {orderProducts.product.name}
                          </div>
                          <div className="product-delivery-date">
                            Arriving on: {dayjs(orderProducts.estimatedDeliveryTimeMs).format('MMMM DD')}
                          </div>
                          <div className="product-quantity">Quantity: {orderProducts.quantity}</div>
                          <button className="buy-again-button button-primary">
                            <img
                              className="buy-again-icon"
                              src="images/icons/buy-again.png"
                            />
                            <span className="buy-again-message">
                              Add to Cart
                            </span>
                          </button>
                        </div>

                        <div className="product-actions">
                          <Link to="/tracking">
                            <button className="track-package-button button-secondary">
                              Track package
                            </button>
                          </Link>
                        </div>
                      </Fragment>
                    );
                  })}

                  
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
