import { Link } from "react-router-dom";
import { useTravel } from "../context/TravelContext.jsx";

export default function Cart() {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useTravel();

  if (!cart.length) {
    return (
      <div className="empty-state glass">
        <h1>Your cart is ready for an adventure</h1>
        <p className="muted">Add a travel package and it will appear here.</p>
        <Link className="btn primary" to="/packages">Explore Packages</Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div>
        <div className="section-heading"><p className="eyebrow">Cart</p><h1>Your selected trips</h1></div>
        <div className="cart-list">
          {cart.map((item) => (
            <article className="cart-item glass" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div><h3>{item.title}</h3><p className="muted">{item.duration}</p><strong>${item.price}</strong></div>
              <div className="quantity-control">
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
              </div>
              <button className="remove" onClick={() => removeFromCart(item.id)}>Remove</button>
            </article>
          ))}
        </div>
      </div>
      <aside className="summary glass">
        <h2>Order Summary</h2>
        <div><span>Subtotal</span><strong>${cartTotal.toLocaleString()}</strong></div>
        <div><span>Service Fee</span><strong>$0</strong></div>
        <div className="summary-total"><span>Total</span><strong>${cartTotal.toLocaleString()}</strong></div>
        <Link className="btn primary wide" to="/booking">Checkout</Link>
      </aside>
    </div>
  );
}
