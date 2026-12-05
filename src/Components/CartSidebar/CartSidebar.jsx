
import { useCart } from "../../Context/CartContext";
import { useNavigate } from "react-router-dom";
import "./CartSidebar.css";

function CartSidebar() {
  const navigate = useNavigate();

  const {
    cart,
    cartOpen,
    setCartOpen,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    console.log("Checkout button clicked");

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setCartOpen(false);
    navigate("/checkout");
  };

  if (!cartOpen) return null;

  return (
    <>
      <div
        className="cart-overlay"
        onClick={() => setCartOpen(false)}
      ></div>

      <div className="cart-sidebar">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button onClick={() => setCartOpen(false)}>×</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <span>🛒</span>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.name}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <div className="cart-quantity">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="cart-remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>Total</span>
            <h3>₹{total}</h3>
          </div>

          <button
            className="cart-checkout"
            onClick={handleCheckout}
            disabled={cart.length === 0}
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  );
}

export default CartSidebar;
