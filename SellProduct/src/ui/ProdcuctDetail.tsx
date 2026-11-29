import { useDispatch } from "react-redux";
import type { Product } from "../data/product";
import { addCart, increaseItemQuantity } from "../features/cart/cartSlice";

interface ArrayProduct {
  product: Product;
  quantity: number
}

function ProdcuctDetail({ product, quantity }: ArrayProduct) {
  const { image, detailName, name, price, description } = product;
  const dispatch = useDispatch()

  function addProduct() {
    const newItem = {
      name,
      image: image,
      quantity: 1,
      price,
      totalPrice: price * 1,
    };
  dispatch(addCart(newItem))
  }

  function addQuantity(){
    dispatch(increaseItemQuantity(name))
  }

  return (
    <div className="info-box">
      <div className="info-item">
        <h2>
          Máy chơi game <b> {detailName} </b>
        </h2>
        <h2>{price.toLocaleString("VI")}đ</h2>

        <p>
          <b style={{ "font-size": 24 } as React.CSSProperties}> {name}</b>{" "}
          {description}
        </p>

        <a onClick={ !quantity? addProduct: addQuantity} className="btn">
          Mua ngay
        </a>
      </div>
    </div>
  );
}

export default ProdcuctDetail;
