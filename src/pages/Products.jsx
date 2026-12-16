import React, { useEffect, useState } from "react";
import { products } from "../assets/assets";
import Cards from "../components/Cards";
// import Search from "../components/Search";

function Products() {
  let [productItems, setProductItems] = useState(false);
  let [sort, setSort] = useState("");
  let [search, setSearch] = useState("");
  let [category, setCategory] = useState([]);

  function handleCategory(event) {
    // if(event)
    if (event.target.checked) {
      setCategory([...category, event.target.value]);
    } else {
      let cat = category.filter((item) => item != event.target.value);
      setCategory(cat);
    }
  }

  useEffect(() => {
    // appplyFilter();

    let productCopy = [...products];

    if (category.length > 0) {
      productCopy = productCopy.filter((item) =>
        category.includes(item.category),
      );
    }

    if (search) {
      console.log(search.toUpperCase());
      productCopy = productCopy.filter((item) =>
        item.title.toUpperCase().includes(search.toUpperCase()),
      );
    }

    if (sort == "low") {
      productCopy.sort((a, b) => a.price - b.price);
    }
    if (sort == "high") {
      // console.log("high part");
      productCopy.sort((a, b) => b.price - a.price);
    }
    console.log(category);
    setProductItems(productCopy);
  }, [sort, search, category]);

  return (
    <div className="flex justify-center text-center min-h-screen  gap-4 box-border">
      <div className=" fixed top-0px left-0 w-1/6  h-full text-center shadow-[0_0_30px_rgba(0,0,0,0.23)]">
        <div className="container text-start text-xl pl-2.5 pt-[50%]">
          <div>
            <input
              className="scale-150 mr-2.5"
              onChange={handleCategory}
              type="checkbox"
              value="men's clothing"
            />
            men's clothing
          </div>
          <div>
            <input
              className="scale-150 mr-2.5"
              onChange={handleCategory}
              type="checkbox"
              value="women's clothing"
            />
            women's clothing
          </div>
          <div>
            <input
              className="scale-150 mr-2.5"
              onChange={handleCategory}
              type="checkbox"
              value="jewelery"
            />
             jewellery
          </div>
          <div>
            <input
              className="scale-150 mr-2.5"
              onChange={handleCategory}
              type="checkbox"
              value="electronics"
            />
            electronics
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 w-4/5 ml-[20%]">
        <div className="flex justify-center items-center gap-6 p-4 ">
          <div className="flex justify-between  w-[50%] rounded-2xl items-center pl-2.5 pr-2.5 shadow-[0_0_30px_rgba(0,0,0,0.23)] bg-white ">
            <input
              className="p-2  font-bold w-4/5 outline-none   "
              type="search"
              placeholder="Search Products"
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="text-2xl">⌕</span>
          </div>
          <select
            className=" p-2  font-bold w-[20%] rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.23)] outline-0 "
            onChange={(e) => setSort(e.target.value)}
            name=""
            id=""
          >
            <option value="">SORTING</option>
            <option value="low">LOW</option>
            <option value="high">HIGH</option>
          </select>
        </div>

        <div className="flex gap-4 flex-wrap justify-center items-center ">
          {productItems ? (
            <>
              {productItems.map((i, index) => (
                <Cards
                  key={index}
                  id={i.id}
                  title={i.title}
                  image={i.image}
                  price={i.price}
                />
              ))}
            </>
          ) : (
            <div className="h-[100vh] flex justify-center items-center">
              <h1 className="text-9xl">LOADING......</h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Products;
