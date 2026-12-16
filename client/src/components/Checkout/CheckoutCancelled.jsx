import { Link } from "react-router-dom";
import "./CheckoutCancelled.css";

function CheckoutCancelled() {
  return (
    <div className="cancelled-container">
      <div className="cancelled-content">
        <h1>Payment Cancelled</h1>
        <p>
          Your payment was cancelled and you were not charged. Your cart still
          has your items, so you can try again when you are ready.
        </p>

        <div className="cancelled-actions">
          <Link to="/checkout" className="retry-link">
            Return to Checkout
          </Link>
          <Link to="/" className="shopping-link">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CheckoutCancelled;
