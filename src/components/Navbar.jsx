import React, { useContext, useEffect, useState } from "react";
import { shopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

function Navbar() {
  // consume
  let { name, setName, cart, getTotalCount } = useContext(shopContext);
  return (
    <div className="flex flex-wrap gap-5  px-5 justify-between items-center border text-[20px] bg-blue-600 mb-5 fixed top-0 left-0 w-full z-10 ">
      <div className=" text-3xl font-medium text-white p-2.5 ">
        <h2>ProductExplorer</h2>
      </div>
      <div className="flex gap-5 p-2.5 px-5 text-[20px]">
        <div className=" p-2 w-28 text-center rounded-2xl text-white">
          <a href=""> Home</a>
        </div>
        <div className=" p-2 w-28 text-center rounded-2xl text-white   ">
          <a href=""> About</a>
        </div>
        <div className=" p-2 w-28 text-center rounded-2xl text-white ">
          <a href=""> Contact</a>
        </div>
        <Link to={'/Cart'} className=" relative p-2 w-28 text-center rounded-2xl text-white bg-amber-500 ">
          <div >
            Cart
            {/* {getTotalCount() == 0 ? (
              ""
            ) : (
              <span
                className="absolute top-1 right-2 bg-red-500 text-white text-xs 
            w-5 h-5 rounded-full flex justify-center items-center"
              >{getTotalCount()}</span>
            )} */}
            {
              getTotalCount()==0 ? '' : <span className="bg-red-800 shadow-2xl text-[10px] h-5 w-5 leading-[10px] text-white rounded-full top-[-7px] right-[-6px] absolute p-1.5">
              {getTotalCount()}
            </span>
            }
          </div>
          {/* <a href="">Cart:{cart}</a> */}
        </Link>
      </div>
    </div>

    // <div>
    //   {name} cart{cart == 0 ? "" : cart}
    //   <br />
    //   <input
    //     onChange={(e) => setName(e.target.value)}
    //     type="text"
    //     placeholder="write brand name here"
    //   />
    // </div>
  );
}

export default Navbar;
