import React, { useContext, useState } from "react";
import { shopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

function Navbar() {
  let { getTotalCount, cartItem } = useContext(shopContext);
  console.log(cartItem);

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-blue-600 border mb-5">
      <div className="flex justify-between items-center px-3 md:px-5">
        <div className="text-2xl md:text-3xl font-medium text-white p-2.5">
          <h2 className="text-[rediant]">ProductExplorer</h2>
        </div>

        <div className="hidden md:flex gap-3 lg:gap-5 p-2.5 items-center text-lg">
          <Link
            to="/"
            className="p-2 w-24 text-center rounded-2xl text-white hover:bg-blue-700"
          >
            Products
          </Link>

          <Link
            to="/About"
            className="p-2 w-24 text-center rounded-2xl text-white hover:bg-blue-700"
          >
            About
          </Link>

          <Link
            to="/Contact"
            className="p-2 w-24 text-center rounded-2xl text-white hover:bg-blue-700"
          >
            Contact
          </Link>

          {Object.keys(cartItem).length === 0 ? (
            <button className="relative p-2 w-24 text-center rounded-2xl text-white bg-amber-500">
              Cart
            </button>
          ) : (
            <Link
              to="/Cart"
              className="relative p-2 w-24 text-center rounded-2xl text-white bg-amber-500"
            >
              Cart
              {getTotalCount() === 0 ? (
                ""
              ) : (
                <span className="bg-red-800 shadow-2xl text-[10px] h-5 w-5 leading-[10px] text-white rounded-full top-[-7px] right-[-6px] absolute p-1.5">
                  {getTotalCount()}
                </span>
              )}
            </Link>
          )}
        </div>

        <div className="flex md:hidden items-center gap-4">
          {Object.keys(cartItem).length == 0 ? (
            <button className="relative p-2 px-4 rounded-xl text-white bg-amber-500">
              Cart
            </button>
          ) : (
            <Link
              to="/Cart"
              className="relative p-2 px-4 rounded-xl text-white bg-amber-500"
            >
              Cart
              {getTotalCount() === 0 ? (
                ""
              ) : (
                <span className="bg-red-800 text-[10px] h-5 w-5 text-white rounded-full flex justify-center items-center absolute top-[-7px] right-[-7px]">
                  {getTotalCount()}
                </span>
              )}
            </Link>
          )}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-3xl p-1"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-2 px-5 pb-4 text-white text-lg">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="p-2 hover:bg-blue-700 rounded-lg"
          >
            Products
          </Link>

          <Link
            to="/About"
            onClick={() => setMenuOpen(false)}
            className="p-2 hover:bg-blue-700 rounded-lg"
          >
            About
          </Link>

          <Link
            to="/Contact"
            onClick={() => setMenuOpen(false)}
            className="p-2 hover:bg-blue-700 rounded-lg"
          >
            Contact
          </Link>
        </div>
      )}
    </div>
  );
}

export default Navbar;
