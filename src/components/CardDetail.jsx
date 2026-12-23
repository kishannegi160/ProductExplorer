
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { products } from "../assets/assets";
import Cards from "./Cards";
import { shopContext } from "../context/ShopContext";

function CardDetail() {
  const [card, setCard] = useState(false);
  const [sameCategory, setSameCategory] = useState([]);
  const [size, setSize] = useState("");
  const { id } = useParams();

  let { handleCart } = useContext(shopContext);

  useEffect(() => {
    let product = [...products];
    let selectProduct = product.find((item) => item.id == id);

    setCard(selectProduct);

    if (selectProduct) {
      let sameCategoryProduct = product.filter(
        (item) => item.category === selectProduct.category
      );

      setSameCategory(sameCategoryProduct);
      setSize("");
    }
  }, [id]);

  return (
    <>
      {card ? (
        <>
          <div className="flex flex-col items-center gap-6 px-3 sm:px-5 pt-5">

            <h1 className="text-xl sm:text-2xl font-bold text-center">
              PRODUCT DETAILS
            </h1>

           
            <div className="w-full md:w-[90%] shadow-2xl p-4 sm:p-6 md:p-8 rounded-xl">

             
              <div className="flex flex-col md:flex-row items-center gap-5 md:gap-8">

                <div className="w-full sm:w-[70%] md:w-[35%] h-[250px] sm:h-[300px] flex justify-center items-center">
                  <img
                    className="h-full w-full object-contain"
                    src={card.image}
                    alt={card.title}
                  />
                </div>

                
                <div className="flex flex-col gap-3 p-2 w-full md:w-[65%] min-w-0">

                  <p className="break-words">
                    <span className="font-bold">ID:</span> {card.id}
                  </p>

                  <p className="break-words">
                    <span className="font-bold">Title:</span> {card.title}
                  </p>

                  <p>
                    <span className="font-bold">Price:</span> ${card.price}
                  </p>

                  <p className="break-words">
                    <span className="font-bold">Category:</span> {card.category}
                  </p>

                  <p className="break-words">
                    <span className="font-bold">Description:</span> {card.description}
                  </p>

                 
                  <p className="font-bold">Sizes:</p>

                  <div className="flex flex-wrap gap-2">
                    {card.size.map((i, index) => (
                      <button
                        key={index}
                        className={`min-w-12 px-3 h-9 border rounded-md font-bold transition-all duration-200
                        ${
                          size === i
                            ? "bg-red-400 text-white"
                            : "hover:bg-red-800 hover:text-white"
                        }`}
                        onClick={() => setSize(i)}
                      >
                        {i}
                      </button>
                    
                    ))}
                  </div>

                </div>
              </div>

              
              <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mt-8">

                <button
                  onClick={() => handleCart(id, size)}
                  className="bg-black text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-gray-800 transition-all duration-300 w-full sm:w-auto"
                >
                  ADD TO CART
                </button>

                    {size ? ( <Link to='/PaymentCart' className="bg-blue-600 text-white px-6 py-3 text-center rounded-lg cursor-pointer hover:bg-blue-700 transition-all duration-300 w-full sm:w-auto">
                  BUY
                </Link>): (<button to='/PaymentCart' className="bg-blue-600 text-white px-6 py-3 text-center rounded-lg cursor-pointer hover:bg-blue-700 transition-all duration-300 w-full sm:w-auto">
                  BUY
                </button>)}
               

              </div>
            </div>
          </div>

          <div className="text-center mt-8 text-xl sm:text-2xl p-3 shadow-[0_0_10px_rgba(0,0,255,0.23)]">
            <h1>Same Category Products</h1>
          </div>

         
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5 px-3 sm:px-5 mt-8">
            {sameCategory.map((item) => (
              <Cards
                key={item.id}
                id={item.id}
                image={item.image}
                title={item.title}
                price={item.price}
              />
            ))}
          </div>
        </>
      ) : (
        <h1 className="text-center mt-10 text-xl">LOADING...</h1>
      )}
    </>
  );
}

export default CardDetail;
