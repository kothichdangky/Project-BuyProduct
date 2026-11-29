import React, { useState } from "react";
import { useProducts } from "../features/useProducts";
import Cart from "../ui/Cart";
import ImageProduct from "../ui/ImageProduct";
import ProdcuctDetail from "../ui/ProdcuctDetail";
import { getCart, getTotalCartQuantity } from "../features/cart/cartSlice";
import { useSelector } from "react-redux";
import { useOrders } from "../features/useOrders";
import { useNavigate } from "react-router-dom";

function Home() {
  const { isLoading, data } = useProducts();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const { data: order } = useOrders();
  const cart = useSelector(getCart);
  const cartQuantity = useSelector(getTotalCartQuantity);

  function handleClick() {
    setOpen(!open);
  }

  if (isLoading) return <h1 className="modal-overlay">...loading</h1>;

  return (
    <>
      <div className="cart">
        {order && order.length >0 ? (
          <i onClick={() => navigate("/order")} className="bx bx-package">
            {" "}
          </i>
        ) : (
          ""
        )}

        <i onClick={handleClick} className="bx bx-cart">
          {!cartQuantity ? (
            ""
          ) : (
            <span className="quantity-cart">{cartQuantity}</span>
          )}
        </i>
      </div>
      <ImageProduct data={data} />

      {data?.map((item) => (
        <ProdcuctDetail
          quantity={cartQuantity}
          product={item}
          key={item?.name}
        />
      ))}

      {open ? (
        <Cart product={cart} quantity={cartQuantity} setOpen={handleClick} />
      ) : (
        ""
      )}
    </>
  );
}

export default Home;
