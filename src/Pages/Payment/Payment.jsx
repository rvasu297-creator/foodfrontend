
import { FiCreditCard, FiDollarSign, FiSmartphone } from "react-icons/fi";
import "./Payment.css";

function Payment({ paymentMethod, setPaymentMethod }) {
  const methods = [
    {
      id: "cod",
      title: "Cash on Delivery",
      description: "Pay when your food arrives",
      icon: <FiDollarSign />,
    },
    {
      id: "upi",
      title: "UPI Payment",
      description: "Pay using UPI apps",
      icon: <FiSmartphone />,
    },
    {
      id: "card",
      title: "Credit / Debit Card",
      description: "Pay using your card",
      icon: <FiCreditCard />,
    },
  ];

  return (
    <div className="payment-section">
      <h2>Select Payment Method</h2>

      <div className="payment-options">
        {methods.map((method) => (
          <div
            key={method.id}
            className={`payment-option ${
              paymentMethod === method.id ? "selected" : ""
            }`}
            onClick={() => setPaymentMethod(method.id)}
          >
            <div className="payment-icon">{method.icon}</div>

            <div className="payment-info">
              <h3>{method.title}</h3>
              <p>{method.description}</p>
            </div>

            <input
              type="radio"
              name="payment"
              checked={paymentMethod === method.id}
              onChange={() => setPaymentMethod(method.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Payment;
