import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../assets/assets";
import Cards from "./Cards";
import { shopContext } from "../context/ShopContext";

function CardDetail() {
  const [card, setCard] = useState(false);
  const [sameCategory, setSameCategory] = useState([]);
  const [size, setSize] = useState("");
  const { id } = useParams();

  let {handleCart} = useContext(shopContext)


  useEffect(() => {
    let product = [...products];
    let selectProduct = product.find((item) => item.id == id);
    setCard(selectProduct);
    console.log(card);
    let sameCategoryProduct = product.filter(
      (item) => item.category === selectProduct.category,
    );
    setSameCategory(sameCategoryProduct);
    console.log(size)
  }, [id,size]);
  // console.log(sameCategory);

  return (
    <>
      {card ? (
        <>
          {" "}
          <div className="flex flex-col items-center gap-6  ">
            <h1 className="text-2xl font-bold pt-2.5">PRODUCT DETAILS </h1>

            <div className="w-[90%] shadow-2xl p-8 rounded-xl flex flex-col flex-wrap ">
              <div className="flex items-center gap-8 h-80 w-2xl w-full flex-wrap">
                <div className="w-[30%]  h-[300px]">
                  <img className=" h-full" src={card.image} alt={card.title} />
                </div>

                <div className="flex flex-col gap-3  p-2 w-[60%] ">
                  <p>ID: {card.id}</p>
                  <p>Title: {card.title}</p>
                  <p>Price: {card.price}$</p>
                  <p>Category: {card.category}</p>
                  <p>Description: {card.description}</p>
                  <p>Sizes : </p>
                  <div className="flex gap-2">
                    {card.size.map((i, index) => (
                      <button key={index} className={`${(size == i)? "bg-red-400 text-white" : ""} hover:bg-red-800 hover:text-white w-full h-8 border  font-bold`} onClick={() => setSize(i)}>{i}</button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-6 mt-6">
                <button
                  onClick={() => handleCart(id, size)}
                  className="bg-black text-white px-6 py-3 rounded-lg cursor-pointer"
                >
                  ADD TO CART
                </button>

                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer">
                  BUY
                </button>
              </div>
            </div>
          </div>
          <div className="text-center mt-5 text-2xl p-2 shadow-[0_0_10px_rgba(0,0,255,0.23)] ">
            <h1>Same Category Products</h1>
          </div>
          <div className="flex flex-wrap justify-center gap-5 mt-10">
            {sameCategory.map((item) => (
              <Cards
                key={item.id}
                id={item.id}
                image={item.image}
                title={item.title}
                price={item.price}
              />
            ))}
          </div>{" "}
        </>
      ) : (
        <h1>LOADING</h1>
      )}
    </>
  );
}

export default CardDetail;
