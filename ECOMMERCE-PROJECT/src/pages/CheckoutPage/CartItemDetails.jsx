import axios from "axios";
import { formatMoney } from "../../assets/utils/formateMoney";
export function CartItemDetails({cartItem,loadCart,loadPaymentSummary}) {
  const deleteItem=async (productid)=>{
    await axios.delete(`/api/cart-items/${productid}`);
    await loadCart();
    await loadPaymentSummary();
  }
  return (
    <div className="cart-item-details">
      <div className="product-name">{cartItem.product.name}</div>
      <div className="product-price">
        {formatMoney(cartItem.product.priceCents)}
      </div>
      <div className="product-quantity">
        <span>
          Quantity: <span className="quantity-label">{cartItem.quantity}</span>
        </span>
        <span className="update-quantity-link link-primary">Update</span>
        <span className="delete-quantity-link link-primary" onClick={()=>deleteItem(cartItem.product.id)}>Delete</span>
      </div>
    </div>
  );
}
