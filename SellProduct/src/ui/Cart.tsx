import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  decreaseItemQuantity,
  getTotalCartPrice,
  increaseItemQuantity,
  type ArrayCart,
} from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import { useCreateOrders } from "../features/order/useCreateOrders";

interface open {
  setOpen: () => void;
  product: ArrayCart;
  quantity: number;
}

function Cart({ setOpen, product, quantity }: open) {
  const total = useSelector(getTotalCartPrice);
  const { createOrder } = useCreateOrders();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function create_order() {
    const id = "#" + Math.floor(Math.random() * 9000) + 1000;

    dispatch(clearCart());
    createOrder({ id, product });
    navigate("/order");
  }

  return (
    <>
      <div onClick={setOpen} className="shadow"></div>
      <div className="modal-overlay">
        <div className="cart-modal">
          <div className="cart-header">
            <h2>Shopping Cart</h2>
            <button onClick={setOpen}>✕</button>
          </div>
          {!quantity
            ? "Giỏ hàng đang rỗng"
            : product.map((item) => (
                <>
                  {" "}
                  <div className="cart-item">
                    <img src={item.image} alt="Laptop" />

                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.price.toLocaleString("VI")} đ</p>
                      <button
                        className="btn-quantity"
                        onClick={() =>
                          dispatch(decreaseItemQuantity(item.name))
                        }
                      >
                        -
                      </button>
                      <input type="number" min={0} readOnly value={quantity} />
                      <button
                        className="btn-quantity"
                        onClick={() =>
                          dispatch(increaseItemQuantity(item.name))
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart-footer">
                    <h3>Total: {total.toLocaleString("VI")} đ</h3>
                    <button onClick={create_order} className="button-footer">
                      Checkout
                    </button>
                  </div>
                </>
              ))}
        </div>
      </div>
    </>
  );
}

export default Cart;
