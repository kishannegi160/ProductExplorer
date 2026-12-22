import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";

// creation
export let shopContext = createContext();

// function to send or receive

function ShopFunction({ children }) {
  let [name, setName] = useState("Kishan");
  let [totalQty, setTotalQty] = useState(0);
  let [totalAmount, setTotalAmount] = useState(0);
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
  let cartData = [];

   console.log(cartItem);
    for (let id in cartItem) {
      for (let size in cartItem[id]) {
        if (cartItem[id][size] > 0) {
          let product = products.find((item) => item.id == id);
          if (product) {
            cartData.push({
              ...product,
              size: size,
              quantity: cartItem[id][size],
            });
          }
        }
      }
    }

  useEffect(() => {
    let totalPrice = cartData.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
    setTotalAmount(totalPrice);
    console.log(totalAmount);

    let totalQty = cartData.reduce((total, item) => {
      return total + item.quantity;
    }, 0);
    setTotalQty(totalQty);
    console.log(totalQty);
  }, [ cartItem]);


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
  let obj = { cartItem, handleCart, getTotalCount, updateQty,totalAmount,totalQty,cartData };
  return <shopContext.Provider value={obj}>{children}</shopContext.Provider>;
}

export default ShopFunction;

// id : {
//     size : number
// }
