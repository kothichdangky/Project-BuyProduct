import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../../store";

 interface Cart {
  name: string;
  image?: string;
  quantity: number;
  price: number;
  totalPrice: number;
}
export type ArrayCart = Cart[];

const initialState = {
  cart: [] as ArrayCart,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCart(state, actions: PayloadAction<Cart>) {
      state.cart.push(actions.payload);
    },
    deleteItem(state, actions) {
      state.cart = state.cart.filter(
        (product) => product?.name !== actions.payload,
      );
    },
    increaseItemQuantity(state, actions) {
      const item = state.cart.find(
        (product) => product?.name === actions.payload,
      );

      if (item) {
        item.quantity++;
        item.totalPrice = item.quantity * item.price;
      }
    },
    decreaseItemQuantity(state, actions) {
      const item = state.cart.find(
        (product) => product?.name === actions.payload,
      );

      if (item) {
        item.quantity--;
        item.totalPrice = item.quantity * item.price;
        if (item.quantity === 0) {
          cartSlice.caseReducers.deleteItem(state, actions);
        }
      }
    },
    clearCart(state) {
      state.cart = [];
    },
  },
});

export const {
  addCart,
  deleteItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const getCart = (state: RootState) => state.cart.cart;

export const getTotalCartQuantity = (state: RootState) =>
  state.cart.cart.reduce(
    (sum, item) => sum + item?.quantity,
    0,
  );

export const getTotalCartPrice = (state: RootState) =>
  state.cart.cart.reduce(
    (sum, item) => sum + item?.totalPrice,
    0,
  );
