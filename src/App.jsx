import React from "react";
import Products from "./pages/Products";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CardDetail from "./components/CardDetail";
import Navbar from "./components/Navbar";
import Cart from './components/Cart';
import PaymentCart from "./components/PaymentCart";
import { toast, ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <BrowserRouter>
        <ToastContainer />

        <Navbar />
        <Routes>
          <Route path="/CradDetail/:id" element={<CardDetail />}></Route>
          <Route path="/" element={<Products />}></Route>
          <Route path="/Cart" element={<Cart/>}></Route>
          <Route path="/PaymentCart" element={<PaymentCart/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
