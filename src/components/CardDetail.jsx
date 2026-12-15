import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../assets/assets";

function CardDetail() {
  const [card, setCard] = useState({});

  const { id } = useParams();
  // console.log(id)
  useEffect(() => {
    products.map((product) => {
      if (product.id == id) {
        setCard(product);
      }
    });
  }, []);

  return (
    <>
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-2xl text-center font-bold">PRODUCT DETAILS</h1>
        <div className="flex items-center w-2xl gap-8 shadow-2xl p-8 rounded-xl">
          <div>
            <img
              className="w-4xl h-64 object-contain"
              src={card.image}
              alt={card.title}
            />
          </div>

          <div className="flex flex-col gap-3">
            <p>ID: {card.id}</p>
            <p>Title: {card.title}</p>
            <p>Price: {card.price}$</p>
            <p>Category: {card.category}</p>
            <p>Description: {card.description}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default CardDetail;
