import React, { useEffect, useState } from 'react'
import Products from '../pages/Products'
import { products } from '../assets/assets'
import { useContext } from 'react';
import { shopContext } from '../context/ShopContext';

function Cart() {
    let product = [...products]

    let [cartProduct, setCartProduct] = useState([])

     let {cartItem, getTotalCount } = useContext(shopContext);
     let keys =Object.keys(cartItem)
    //  console.log(keys[0])
      
     useEffect(()=>{

    let cart = product.find((item) => item.id == keys[0]);
    setCartProduct(cart); 
    console.log(cartProduct) 
     },[])
  
    
   
    
    
  return (
    <div>
        <div className='flex mt-[90px] border-2 border-red-500 p-5 justify-center gap-10'>
            <div className='h-50 w-[30%] border'></div>
            <div className='h-50 w-[60%] border flex flex-col gap-2.5 box-border p-5'>
                <div className='h-[40%] border w-full flex gap-2.5 justify-center items-center p-2.5'>
                    <div className='h-[90%] w-[50%] border'></div>
                    <div className='h-[90%] w-[40%] border'></div>
                    <div className='h-[90%] w-[10%] border'></div>
                </div>
                <div className='h-[40%] border w-[100px]'></div>
            </div>
        </div>
    </div>
  )
}

export default Cart