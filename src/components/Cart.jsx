import React, { useEffect, useState } from "react";

import { products } from "../assets/assets";
import { useContext } from "react";
import { shopContext } from "../context/ShopContext";

function Cart() {
  let cartData = [];
  let { cartItem } = useContext(shopContext);
  console.log(Object.entries(cartItem));

  Object.entries(cartItem).forEach(([id, sizes]) => {
    Object.entries(sizes).forEach(([size, quantity]) => {
      let product = products.find((item) => item.id == id);

      if (product) {
        cartData.push({
          ...product,
          size: size,
          quantity: quantity,
        });
      }
    });
  });
  console.log(cartData);

  // console.log(cartData);
  //     let product = [...products]

  //      let {cartItem, getTotalCount } = useContext(shopContext);
  //      console.log(cartItem) // here i got data from my usecontext
  //         // now i want to show my detail in the cart form which i make
  //         // in form of jsx (in the return jsx) so how get the other data
  //         // like product name  and efficently show in my cart and if
  //         // there same id but defferent size then show them defferent cart

  return (
    <>
      <div className="flex flex-col gap-5 mt-[96px]">
        {cartData.map((item)=>(
        <div className="flex box-border p-2.5 gap-10 justify-center bg-blue-50 rounded ">
          <div className="h-[200px] w-[15%] shadow-xl/20  p-5 bg-white ">
            <img className="h-full w-full " src={item.image} alt="" />
          </div>
          <div className="h-[200px] w-[70%] flex flex-col gap-2.5 box-border p-5 text-[18px] font-bold ">
            <h1 className="">Product Name : {item.title}</h1>
            <p className="text-gray-500 ">Size : <span className="text-blue-700">{item.size}</span></p>
            <h2 className="">Price : ${item.price}</h2>
            <div className="flex gap-5 items-center ">
              <div className="flex rounded box-border bg-blue-100">
                <span className="w-5  text-center">-</span>
                <h2 className="w-10  text-center">{item.quantity}</h2>
                <span className="w-5  text-center">+</span>
              </div>
              <div>
                <p className="rounded box-border bg-blue-100 w-[150px] text-center "> Total :  ${item.quantity * item.price}</p>
              </div>
            </div>
          </div>
        </div>
        ))}
      </div>
    </>
  );
}

export default Cart;
