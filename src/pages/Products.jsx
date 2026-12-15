import React, { useEffect, useState } from "react";
import { products } from "../assets/assets";
import Cards from "../components/Cards";

function Products() {
  let [productItems, setProductItems] = useState(false);
  let [sort, setSort] = useState("");

  function appplyFilter() {
  
  }

  useEffect(() => {
    // appplyFilter();

      let productCopy = [...products];

    if (sort == "low") {
      productCopy.sort((a, b) => a.price - b.price);
    }
    if (sort == "high") {
      console.log("high part");
      productCopy.sort((a, b) => b.price - a.price);
    }
    setProductItems(productCopy);
  }, [sort]);
  return (
    <div className="">
      <select onChange={(e) => setSort(e.target.value)} name="" id="">
        <option value="">SORTING</option>
        <option value="low">LoW</option>
        <option value="high">HIGH</option>
      </select>
      <div className="flex gap-4 flex-wrap justify-center items-center">
        {productItems ? (
          <>
            {productItems.map((i, index) => (
              <Cards key={index} id={i.id} title={i.title} image={i.image} p={i.price} />
            ))}
          </>
        ) : (
          <div className="h-[100vh] flex justify-center items-center">
            <h1 className="text-9xl">LOADING......</h1>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
