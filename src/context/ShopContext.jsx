import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

// creation
export let shopContext = createContext();

// function to send or receive

function ShopFunction({ children }) {
  let [name, setName] = useState("Kishan");
  let [cartItem, setCartItem] = useState({});

  function handleCart(id, size) {
    if (!size) {
      toast.error("🦄 select the size!");

      return;
    }
    console.log(size, "", id);

    let cartData = structuredClone(cartItem);
    if (cartData[id]) {
      if (cartData[id][size]) {
        cartData[id][size] += 1;
      } else {
        console.log("different size with same id");
        cartData[id][size] = 1;
      }
    } else {
      console.log("nahi hain");
      cartData[id] = {};
      cartData[id][size] = 1;
    }
    setCartItem(cartData);
  }

  function getTotalCount() {
    let cartData = structuredClone(cartItem);
    let total = 0;
    for (let id in cartData) {
      // console.log("count ", id);
      for (let size in cartData[id]) {
        // console.log("size in count ", cartData[id][size]);
        if (cartData[id][size] > 0) {
          total += cartData[id][size];
        }
      }
    }
    return total;
  }
  function updateQty(id, size, value) {
    console.log(id, size, value);
    let cart = structuredClone(cartItem)
    cart[id][size]= value
    setCartItem(cart)
  }

  // function deleteQty(id,size){
  //   console.log(id,size)
  //   let cart = structuredClone(cartItem)
  //   // cart[id][size] = cart[id][size]-1
  //  delete(cart[id][size]);
  //   setCartItem(cart)
  // }
  useEffect(() => {
    // console.log(cartItem);
    let d = getTotalCount();
    console.log("TOTAL ", d);
  }, [cartItem]);
  let obj = { cartItem, handleCart, getTotalCount, updateQty };
  return <shopContext.Provider value={obj}>{children}</shopContext.Provider>;
}

export default ShopFunction;

// id : {
//     size : number
// }
