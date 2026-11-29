import type { ArrayCart } from "../features/cart/cartSlice";

export interface OrderInter {
  id: string;
  product: ArrayCart
}

type OrderArray = OrderInter[]

export const Order:OrderArray = [
  // {
  //   id: "#1414",
  //   product: [{
  //   name: "ROG Ally",
  //   price: 12990000,
  //   quantity: 1,
  //   totalPrice: 12990000
  // },{
  //   name: "another ROG Ally",
  //   price: 12990000,
  //   quantity: 1,
  //   totalPrice: 12990000
  // }]
  // }
]