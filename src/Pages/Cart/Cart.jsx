
import { useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import "./Cart.css";

function Cart() {
  const { cartItems, removeFromCart, cartTotal, updateQuantity } =
    useContext(CartContext);

  console.log("Cart Items:", cartItems);

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>

      {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />

          <div className="cart-item-info">
            <h4>{item.name}</h4>

            <p>
              ${Number(item.finalPrice).toFixed(2)} × {item.quantity}
            </p>

            <div className="quantity-controls">
              <button
                onClick={() => updateQuantity(item.id, -1)}
                disabled={item.quantity <= 1}
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => updateQuantity(item.id, 1)}>
                +
              </button>
            </div>
          </div>

          <button
            className="remove-btn"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <h3 className="cart-total">
        Total: ${cartTotal.toFixed(2)}
      </h3>
    </div>
  );
}

export default Cart;
