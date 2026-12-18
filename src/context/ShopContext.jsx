import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

// creation
export let shopContext = createContext();

// function to send or receive

function ShopFunction({ children }) {
  let [name, setName] = useState("Kishan");
  let [cartItem, setCartItem] = useState({});
  let [cart, setCart] = useState(0);

  function handleCart(id, size) {
    if (!size) {
      toast.info("🦄 Wow so easy!", {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });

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
  useEffect(() => {
    // console.log(cartItem);
    let d = getTotalCount();
    console.log("TOTAL ", d);
  }, [cartItem]);
  let obj = { cartItem, handleCart, getTotalCount };
  return <shopContext.Provider value={obj}>{children}</shopContext.Provider>;
}

export default ShopFunction;

// id : {
//     size : number
// }
