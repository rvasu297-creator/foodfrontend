
import { useEffect, useState } from "react";
import { FiPackage } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import "./Myorder.css";

const API_URL = "https://foodbackend-893i.onrender.com/api";

function MyOrder() {
  const navigate = useNavigate();
  const { authorizedRequest } = useCart();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await authorizedRequest(
          `${API_URL}/my-orders/`,
          {
            method: "GET",
          }
        );

        if (!response) {
          setOrders([]);
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to fetch orders"
          );
        }

        setOrders(Array.isArray(data) ? data : []);

      } catch (error) {
        console.error("My Orders Error:", error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [authorizedRequest]);

  const hasOrders = orders.some(
    (order) => order.items && order.items.length > 0
  );

  return (
    <div className="my-order-page">
      <div className="my-order-container">

        <h2>My Orders</h2>

        {loading ? (
          <p>Loading orders...</p>
        ) : !hasOrders ? (
          <div className="my-order-empty">
            <div className="my-order-icon">
              <FiPackage />
            </div>

            <p>You haven't placed any orders yet.</p>

            <button onClick={() => navigate("/")}>
              Explore Foods
            </button>
          </div>
        ) : (
          <div className="my-order-list">
            {orders.map((order) => (
              order.items.map((item) => (
                <div
                  className="my-order-card"
                  key={item.id}
                >
                  <div className="my-order-image">
                    <img
                      src={item.food_image}
                      alt={item.food_name}
                    />
                  </div>

                  <div className="my-order-info">
                    <h3>{item.food_name}</h3>

                    <p>Quantity: {item.quantity}</p>

                    <h4>
                      ₹{Number(item.price) * item.quantity}
                    </h4>
                  </div>
                </div>
              ))
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default MyOrder;
