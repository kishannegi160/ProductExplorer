
import React, { useEffect, useState } from "react";
import { products } from "../assets/assets";
import Cards from "../components/Cards";

function Products() {
  let [productItems, setProductItems] = useState(false);
  let [sort, setSort] = useState("");
  let [search, setSearch] = useState("");
  let [category, setCategory] = useState([]);
  let [showFilters, setShowFilters] = useState(false);

  const categories = [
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
  ];

 
  function handleCategory(event) {
    if (event.target.checked) {
      setCategory([...category, event.target.value]);
    } else {
      let cat = category.filter(
        (item) => item !== event.target.value
      );
      setCategory(cat);
    }
  }


  useEffect(() => {
    let productCopy = [...products];

    if (category.length > 0) {
      productCopy = productCopy.filter((item) =>
        category.includes(item.category)
      );
    }

    if (search) {
      productCopy = productCopy.filter((item) =>
        item.title.toUpperCase().includes(search.toUpperCase())
      );
    }

    if (sort === "low") {
      productCopy.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      productCopy.sort((a, b) => b.price - a.price);
    }

    setProductItems(productCopy);
  }, [sort, search, category]);

  return (
    <div className="flex flex-col lg:flex-row gap-5 min-h-screen pt-[85px] px-3 md:px-5">

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[260px] shrink-0">

        <div className="sticky top-[90px] h-[calc(100vh-100px)] bg-white rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.15)] px-5 py-6 overflow-y-auto">

          <div className="flex justify-between items-center border-b-2 border-blue-800 pb-4 mb-5">

            <h2 className="text-xl font-bold text-gray-800">
              Filter Products
            </h2>

            <button
              onClick={() => setCategory([])}
              className="text-blue-600 font-semibold text-sm hover:text-blue-800 transition-colors"
            >
              Clear All
            </button>

          </div>

          <div className="flex flex-col gap-4">

            {categories.map((item) => (
              <label
                key={item}
                className="flex items-center gap-3 text-[17px] text-gray-700 cursor-pointer hover:text-blue-600 transition-colors"
              >

                <input
                  type="checkbox"
                  value={item}
                  checked={category.includes(item)}
                  onChange={handleCategory}
                  className="w-[19px] h-[19px] accent-blue-600 cursor-pointer shrink-0"
                />

                <span className="capitalize">{item}</span>

              </label>
            ))}

          </div>

        </div>
      </aside>


      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col gap-4">

        {/* Mobile Filter Button */}
        <div className="lg:hidden">

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full bg-white shadow-lg rounded-xl p-3 font-semibold text-blue-700 flex justify-between items-center"
          >

            <span>
              {showFilters ? "Hide Filters" : "Show Filters"}
            </span>

            <span>
              {showFilters ? "▲" : "▼"}
            </span>

          </button>

          
          {showFilters && (

            <aside className="mt-3 bg-white rounded-2xl shadow-lg p-5 max-h-[350px] overflow-y-auto">

              <div className="flex justify-between items-center border-b-2 border-blue-800 pb-4 mb-5">

                <h2 className="text-xl font-bold text-gray-800">
                  Filter Products
                </h2>

                <button
                  onClick={() => setCategory([])}
                  className="text-blue-600 font-semibold text-sm hover:text-blue-800 transition-colors"
                >
                  Clear All
                </button>

              </div>

              <div className="flex flex-col gap-4">

                {categories.map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 text-[17px] text-gray-700 cursor-pointer hover:text-blue-600 transition-colors"
                  >

                    <input
                      type="checkbox"
                      value={item}
                      checked={category.includes(item)}
                      onChange={handleCategory}
                      className="w-[19px] h-[19px] accent-blue-600 cursor-pointer shrink-0"
                    />

                    <span className="capitalize">{item}</span>

                  </label>
                ))}

              </div>

            </aside>

          )}

        </div>


        
        <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 p-2">

        
          <div className="flex justify-between items-center w-full sm:flex-1 rounded-2xl pl-3 pr-3 shadow-[0_0_30px_rgba(0,0,0,0.15)] bg-white">

            <input
              className="p-3 font-bold w-full outline-none min-w-0"
              type="search"
              placeholder="Search Products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <span className="text-2xl shrink-0">⌕</span>

          </div>

         
          <select
            className="p-3 font-bold w-full sm:w-[200px] rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.15)] outline-none bg-white"
            onChange={(e) => setSort(e.target.value)}
            value={sort}
          >

            <option value="">SORTING</option>
            <option value="low">LOW</option>
            <option value="high">HIGH</option>

          </select>

        </div>


       
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5 items-start">

          {productItems ? (

            productItems.length > 0 ? (

              productItems.map((i) => (
                <Cards
                  key={i.id}
                  id={i.id}
                  title={i.title}
                  image={i.image}
                  price={i.price}
                />
              ))

            ) : (

              <div className="col-span-full py-20 text-center">
                <h1 className="text-xl md:text-3xl font-semibold text-gray-600">
                  No Products Found
                </h1>
              </div>

            )

          ) : (

            <div className="col-span-full h-[50vh] flex justify-center items-center">
              <h1 className="text-2xl md:text-5xl">
                LOADING......
              </h1>
            </div>

          )}

        </div>

      </main>
    </div>
  );
}

export default Products;
