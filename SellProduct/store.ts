import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./src/features/cart/cartSlice";
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export default store;
