import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import CartItem from "../components/CartItem";
import { clearCart } from "../redux/cartSlice";

function Cart() {
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name || !email) {
      alert("Please fill in all fields.");
      return;
    }

    alert(
      `Thank you ${name}! Your order has been submitted.`
    );

    setName("");
    setEmail("");

    dispatch(clearCart());
  };

  return (
    <main className="page">
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty 🛒</h2>
          <p>Add some products to your cart.</p>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}
          </div>

          <div className="cart-summary">
            <h2>
              Total: ${total.toFixed(2)}
            </h2>

            <button
              onClick={() =>
                dispatch(clearCart())
              }
            >
              Clear Cart
            </button>
          </div>

          <form
            className="checkout-form"
            onSubmit={handleSubmit}
          >
            <h2>Checkout</h2>

            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
            />

            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
            />

            <button type="submit">
              Place Order
            </button>
          </form>
        </>
      )}
    </main>
  );
}

export default Cart;