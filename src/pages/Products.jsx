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

    // if (category.length > 0) {
    //   productCopy = productCopy.filter((item) =>
    //     category.includes(item.category),
    //   );
    // }

    if (search) {
      productCopy = productCopy.filter((item) =>
        item.title.toUpperCase().includes(search.toUpperCase()),
      );
    }

    // if (search) {
    //   console.log(search.toUpperCase());
    //   productCopy = productCopy.filter((item) =>
    //     item.title.toUpperCase().includes(search.toUpperCase()),
    //   );
    // }

    if (sort == "low") {
      productCopy.sort((a, b) => a.price - b.price);
    }
    if (sort == "high") {
      // console.log("high part");
      productCopy.sort((a, b) => b.price - a.price);
    }
    // console.log(category);
    setProductItems(productCopy);
  }, [sort, search, category]);

  return (
    <div className="flex justify-center text-center min-h-screen  gap-4 box-border ">
     
        <aside
          className="fixed top-[96px] left-0 w-[260px] h-[calc(100vh-96px)] 
                 bg-white rounded-r-2xl shadow-[0_0_25px_rgba(0,0,0,0.15)] 
              px-5 py-6 overflow-y-auto"
        >
         

          <div
            className="flex justify-between items-center 
            border-b-2 border-blue-800 pb-4 mb-5"
          >
            <h2 className="text-xl font-bold text-gray-800">Filter Products</h2>

            <button
              onClick={() => setCategory([])}
              className="text-blue-600 font-semibold text-sm
               hover:text-blue-800 transition-colors"
            >
              Clear All
            </button>
          </div>

         

          <div className="flex flex-col gap-4">
            {[
              "men's clothing",
              "women's clothing",
              "jewelery",
              "electronics",
              "footwear",
              "sports",
              "toys",
              "beauty",
              "bags",
              "books",
              "accessories",
              "home & kitchen",
            ].map((item) => (
              <label
                key={item}
                className="flex items-center gap-3 
          text-[17px] text-gray-700 cursor-pointer
          hover:text-blue-600 transition-colors"
              >
                <input
                  type="checkbox"
                  value={item}
                  checked={category.includes(item)}
                  onChange={handleCategory}
                  className="w-[19px] h-[19px] accent-blue-600
                      cursor-pointer"
                />

                <span className="capitalize">{item}</span>
              </label>
            ))}
          </div>
        </aside>
      
      <div className="flex flex-col gap-4 w-4/5 ml-[20%] mt-[96px]">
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
