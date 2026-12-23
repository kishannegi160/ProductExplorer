import React, { useContext, useEffect, useState } from "react";

import { products } from "../assets/assets";
import { shopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

function Cart() {
  
  // let cartData = [];
  let { cartItem, updateQty,totalAmount,totalQty,cartData } = useContext(shopContext);

  // Object.entries(cartItem).forEach(([id, sizes]) => {
  //   Object.entries(sizes).forEach(([size, quantity]) => {
  //     if (cartItem[id][size] > 0) {
  //       let product = products.find((item) => item.id == id);

  //       if (product) {
  //         cartData.push({
  //           ...product,
  //           size: size,
  //           quantity: quantity,
  //         });
  //       }
  //     }
  //   });
  // });
  // console.log(cartItem);
  // for (let id in cartItem) {
  //   for (let size in cartItem[id]) {
  //     if (cartItem[id][size] > 0) {
  //       let product = products.find((item) => item.id == id);
  //       if (product) {
  //         cartData.push({
  //           ...product,
  //           size: size,
  //           quantity: cartItem[id][size],
  //         });
  //       }
  //     }
  //   }
  // }
  console.log(cartData);
  
  return (
    <>
      <div className="flex flex-col gap-5 mt-[90px] px-3 sm:px-5">
        {cartData.map((item) => (
          <div
            key={`${item.id}-${item.size}`}
            className="flex flex-col sm:flex-row box-border p-3 sm:p-4 gap-4 sm:gap-6 md:gap-10 items-center bg-blue-50 rounded-xl shadow-md"
          >
            <div className="h-[180px] sm:h-[200px] w-full sm:w-[30%] md:w-[20%] shadow-lg p-4 bg-white rounded-lg flex justify-center items-center">
              <img
                className="h-full w-full object-contain"
                src={item.image}
                alt={item.title}
              />
            </div>

            <div className="min-h-[180px] w-full sm:w-[70%] md:w-[80%] flex flex-col gap-3 box-border p-2 sm:p-4 text-sm sm:text-base md:text-lg font-bold min-w-0">
              <h1 className="break-words">Product Name : {item.title}</h1>

              <p className="text-gray-500">
                Size :<span className="text-blue-700 ml-2">{item.size}</span>
              </p>

              <h2>Price : ${item.price}</h2>

              <div className="flex flex-wrap gap-3 sm:gap-5 items-center justify-between">
                <div className="flex rounded box-border bg-blue-100 items-center">
                  <input
                    onChange={(e) =>
                      updateQty(item.id, item.size, Number(e.target.value))
                    }
                    min={1}
                    defaultValue={item.quantity}
                    type="number"
                    className=" outline-blue-300 px-5 py-1 "
                  />
                </div>

                <div>
                  <p className="rounded box-border bg-red-700 text-white px-10 py-2 text-center">
                    <button onClick={(e) => updateQty(item.id, item.size, 0)}>
                      Delete
                    </button>
                    {/* <button onClick={(e)=>deleteQty(item.id,item.size)}>Delete</button> */}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
        {cartData == 0 ? (
          ""
        ) : (
          <div
            className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-6
              w-full p-4 sm:p-6 md:p-8 bg-blue-50 rounded-xl shadow-md box-border"
          >
            
            <div
              className="flex flex-col sm:flex-row gap-3 w-full lg:flex-1"
            >
              <h1
                className="bg-blue-200 p-3 sm:p-4 font-bold text-sm sm:text-base md:text-lg
                  rounded-lg text-center flex-1"
              >
                Total Items : {totalQty}
              </h1>

              <h1
                className="bg-blue-200 p-3 sm:p-4 font-bold text-sm sm:text-base md:text-lg
                     rounded-lg text-center flex-1"
              >
                Total Amount : ${totalAmount}
              </h1>
            </div>

            
            <Link to='/PaymentCart'
              className="w-full lg:w-auto bg-blue-600 text-white cursor-pointer rounded-xl p-3 sm:px-8 sm:py-4
                text-base text-center sm:text-lg md:text-xl font-semibold transition-all duration-300 ease-in-out
               hover:bg-blue-700 hover:scale-[1.02] "
            >
              Confirm to payment →
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;
