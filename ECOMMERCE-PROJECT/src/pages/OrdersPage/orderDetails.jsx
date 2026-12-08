import { Fragment } from "react";
import dayjs from "dayjs";
import { Link } from "react-router";
export function OrderDetails({order}){
    return (
        <>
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
        </>
    )
}