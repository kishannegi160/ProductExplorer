import React from "react";
import Products from "./pages/Products";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CardDetail from "./components/CardDetail";

function App() {
  return (
    <>
      
      <BrowserRouter>
      <Routes>
        
        <Route path="/CradDetail/:id" element={<CardDetail/>}></Route>
        <Route path="/" element={<Products />}></Route>
      </Routes>
      </BrowserRouter>
    </>

  );
}

export default App;
