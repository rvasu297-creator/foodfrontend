
import { useState } from "react";
import { useCart } from "../../Context/CartContext";
import { useNavigate } from "react-router-dom";
import {
  FiMapPin,
  FiCreditCard,
  FiShoppingBag,
} from "react-icons/fi";
import Payment from "../../Pages/Payment/Payment";
import "./Checkout.css";

const API_URL = "https://foodbackend-893i.onrender.com/api";

function Checkout() {
  const { cart, clearCart, authorizedRequest } = useCart();
  const navigate = useNavigate();

  const [payment, setPayment] = useState("cod");
  const [loading, setLoading] = useState(false);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    email: "",
    street: "",
    city: "",
    pincode: "",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const deliveryFee = cart.length > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!localStorage.getItem("accessToken")) {
      alert("Please login to place your order");
      navigate("/");
      window.dispatchEvent(new Event("open-login-popup"));
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        ...address,
        payment_method: payment,
        items: cart.map((item) => ({
          food_id: item.id,
          quantity: item.quantity,
        })),
      };

      const response = await authorizedRequest(
        `${API_URL}/place-order/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(orderData),
        }
      );

      if (!response) {
        alert("Please login again");
        navigate("/");
        return;
      }

      const responseText = await response.text();

      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
          data.detail ||
          "Unable to place your order"
        );
      }

      clearCart();

      alert("Your order placed successfully!");

      navigate("/my-orders");

    } catch (error) {
      console.error("Order Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <button onClick={() => navigate("/")}>
          🍴 FoodieHub
        </button>

        <span>
          <FiCreditCard /> Secure Checkout
        </span>
      </div>

      <div className="checkout-container">
        <div className="checkout-left">
          <div className="checkout-title">
            <h1>Checkout</h1>
            <p>Complete your order in a few simple steps.</p>
          </div>

          <form onSubmit={handleOrder}>
            <div className="checkout-box">
              <div className="checkout-box-heading">
                <FiMapPin />
                <h2>Delivery Address</h2>
              </div>

              <div className="checkout-form-grid">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={address.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={address.phone}
                  onChange={handleChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={address.email}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="street"
                  placeholder="House No. / Street Address"
                  value={address.street}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={address.city}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="pincode"
                  placeholder="Pincode"
                  value={address.pincode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="checkout-box">
              <div className="checkout-box-heading">
                <FiCreditCard />
                <h2>Payment Method</h2>
              </div>

              <Payment
                paymentMethod={payment}
                setPaymentMethod={setPayment}
              />
            </div>

            <button
              className="place-order-btn"
              type="submit"
              disabled={loading || cart.length === 0}
            >
              {loading ? "Placing Order..." : "Place Order"}
              <span>₹{total}</span>
            </button>
          </form>
        </div>

        <div className="checkout-right">
          <div className="checkout-summary">
            <div className="checkout-box-heading">
              <FiShoppingBag />
              <h2>Order Summary</h2>
            </div>

            {cart.length === 0 ? (
              <div className="checkout-empty">
                <p>Your cart is empty</p>

                <button onClick={() => navigate("/")}>
                  Browse Foods
                </button>
              </div>
            ) : (
              <div className="checkout-order-items">
                {cart.map((item) => (
                  <div className="checkout-item" key={item.id}>
                    <div className="checkout-item-image">
                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <span>{item.quantity}</span>
                    </div>

                    <div className="checkout-item-info">
                      <h3>{item.name}</h3>

                      <p>
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>

                    <span className="checkout-item-price">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="checkout-bill">
              <div>
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div>
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>

              <div className="checkout-grand-total">
                <h3>Total</h3>
                <h3>₹{total}</h3>
              </div>
            </div>

            <div className="checkout-note">
              <span>🍴</span>

              <p>
                Your delicious food will be freshly prepared
                and delivered to you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
