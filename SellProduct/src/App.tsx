import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./ui/AppLayout";
import Home from "./pages/Home";
import Order from "./pages/Order";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element= {<Navigate replace to="product" />} />
            <Route path="product" element= {<Home/>} />
            <Route path="order" element= {<Order/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
