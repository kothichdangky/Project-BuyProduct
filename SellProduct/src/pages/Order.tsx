import type React from "react";
import { useOrders } from "../features/useOrders";
import { useNavigate } from "react-router-dom";

function Order() {
  const { isLoading, data } = useOrders();
  const navigate = useNavigate();

  if (isLoading) return <h1 className="modal-overlay">...loading</h1>;

  return (
    <div className="order-box">
      <h2
        onClick={() => navigate(-1)}
        style={
          {
            padding: "20px",
            color: "#dc2626",
            cursor: "pointer",
          } as React.CSSProperties
        }
      >
        <i className="bx bx-chevron-left"></i> Quay lại
      </h2>
      <h2 style={{ padding: "20px", color: "#dc2626" } as React.CSSProperties}>
        Order
      </h2>
      <table className="order-table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {data?.map((order) =>
            order.product.map((item, index) => (
              <tr>
                {index === 0 && <td rowSpan={order.product.length}> {order.id}</td>}
                <td>{item.name}</td>
                <td>{item.price} đ</td>
                <td>
                  <input
                    type="number"
                    disabled
                    readOnly
                    defaultValue={item.quantity}
                  />
                </td>
                <td>{item.totalPrice} đ</td>
              </tr>
            )),
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Order;
