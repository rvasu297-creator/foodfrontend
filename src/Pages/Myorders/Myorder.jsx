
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
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await authorizedRequest(
          `${API_URL}/my-orders/`,
          {
            method: "GET",
          }
        );

        if (!response) {
          throw new Error("Please login to view your orders.");
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail ||
            data.message ||
            "Unable to fetch orders"
          );
        }

        if (isMounted) {
          setOrders(Array.isArray(data) ? data : []);
        }

      } catch (error) {
        console.error("My Orders Error:", error);

        if (isMounted) {
          setError(error.message);
          setOrders([]);
        }

      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchOrders();

    return () => {
      isMounted = false;
    };
  }, [authorizedRequest]);

  const orderItems = orders.flatMap((order) =>
    Array.isArray(order.items) ? order.items : []
  );

  return (
    <div className="my-order-page">
      <div className="my-order-container">

        <h2>My Orders</h2>

        {loading ? (
          <p>Loading orders...</p>
        ) : error ? (
          <div className="my-order-empty">
            <div className="my-order-icon">
              <FiPackage />
            </div>

            <p>{error}</p>

            <button onClick={() => navigate("/")}>
              Go Home
            </button>
          </div>
        ) : orderItems.length === 0 ? (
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

            {orderItems.map((item, index) => (
              <div
                className="my-order-card"
                key={item.id || index}
              >
                <div className="my-order-image">
                  <img
                    src={item.food_image}
                    alt={item.food_name || "Food"}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                <div className="my-order-info">
                  <h3>{item.food_name}</h3>

                  <p>
                    Quantity: {item.quantity}
                  </p>

                  <h4>
                    ₹
                    {(
                      Number(item.price) *
                      Number(item.quantity)
                    ).toFixed(2)}
                  </h4>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default MyOrder;
