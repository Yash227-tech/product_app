import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toINR } from "../utils/productHelpers";
function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    payment: "credit",
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };
  if (orderPlaced) {
    return (
      <div className="order-success">
        <div className="success-icon">✅</div>
        <h2>Order Placed Successfully!</h2>
        <p>Thank you, <strong>{form.name}</strong>! Your order has been placed.</p>
        <p className="success-email">
          A confirmation email will be sent to <strong>{form.email}</strong>
        </p>
        <Link to="/" className="continue-shopping-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }
  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">📦</div>
        <h2>Nothing to checkout</h2>
        <p>Add some products to your cart first.</p>
        <Link to="/" className="continue-shopping-btn">
          Browse Products
        </Link>
      </div>
    );
  }
  return (
    <div className="checkout-page">
      <div className="page-header">
        <h1>Checkout</h1>
        <p className="page-subtitle">Complete your order</p>
      </div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>Personal Information</h3>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-section">
            <h3>Shipping Address</h3>
            <div className="form-group">
              <label htmlFor="address">Full Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="123 Main Street, City, State, PIN"
                value={form.address}
                onChange={handleChange}
                required
                rows={3}
              />
            </div>
          </div>
          <div className="form-section">
            <h3>Payment Method</h3>
            <div className="payment-options">
              <label className={`payment-option ${form.payment === "credit" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="credit"
                  checked={form.payment === "credit"}
                  onChange={handleChange}
                />
                <span className="payment-icon">💳</span>
                <span>Credit Card</span>
              </label>
              <label className={`payment-option ${form.payment === "debit" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="debit"
                  checked={form.payment === "debit"}
                  onChange={handleChange}
                />
                <span className="payment-icon">🏦</span>
                <span>Debit Card</span>
              </label>
              <label className={`payment-option ${form.payment === "upi" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={form.payment === "upi"}
                  onChange={handleChange}
                />
                <span className="payment-icon">📱</span>
                <span>UPI</span>
              </label>
              <label className={`payment-option ${form.payment === "cod" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={form.payment === "cod"}
                  onChange={handleChange}
                />
                <span className="payment-icon">💵</span>
                <span>Cash on Delivery</span>
              </label>
            </div>
          </div>
          <button type="submit" className="place-order-btn">
            🛍️ Place Order — {toINR(totalPrice)}
          </button>
        </form>
        <div className="checkout-summary">
          <h3>Order Review</h3>
          <div className="checkout-items">
            {cartItems.map((item) => (
              <div className="checkout-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="checkout-item-info">
                  <span className="checkout-item-title">{item.title}</span>
                  <span className="checkout-item-qty">Qty: {item.quantity}</span>
                </div>
                <span className="checkout-item-price">
                  {toINR(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="summary-divider"></div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{toINR(totalPrice)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Checkout;
