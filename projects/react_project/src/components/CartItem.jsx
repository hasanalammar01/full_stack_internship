import { useDispatch } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">

      <img
        src={item.image}
        alt={item.title}
      />

      <div className="cart-info">

        <h3>{item.title}</h3>

        <p>
          ${item.price.toFixed(2)}
        </p>

        <div className="quantity">

          <button
            onClick={() =>
              dispatch(decreaseQuantity(item.id))
            }
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() =>
              dispatch(increaseQuantity(item.id))
            }
          >
            +
          </button>

        </div>

        <button
          className="remove-button"
          onClick={() =>
            dispatch(removeFromCart(item.id))
          }
        >
          Remove
        </button>

      </div>

    </div>
  );
}

export default CartItem;