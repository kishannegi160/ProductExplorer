import React from "react";

function PaymentCart() {
  return (
    <div className="flex flex-col gap-5 mt-[90px] px-3 sm:px-5 lg:px-40">
      <div>
        <form className="flex  gap-20 font-semibold  bg-blue-100 p-10 justify-between  rounded-2xl shadow-2xl box-border">
          <div className=" flex flex-col gap-5">
            <div className="flex flex-col gap-2.5 ">
              <label htmlFor="">Name on Card</label>
              <input
                className="p-2.5 px-5 bg-blue-50"
                type="text"
                placeholder="Name"
              />
            </div>
            <div className="flex flex-col gap-2.5">
              <label htmlFor="">Card Number</label>
              <input
                className="p-2.5 px-5 bg-blue-50 "
                type="number"
                placeholder="1111 2222 3333 4444"
              />
            </div>
            <div className="flex gap-10 w-full box-border justify-center">
              <div className="flex flex-col gap-2.5 w-[45%]">
                <label htmlFor="">Expiration date</label>
                <input
                  className="p-2.5 px-5 bg-blue-50"
                  type="date"
                  placeholder="mm/yy"
                />
              </div>
              <div className="flex flex-col gap-2.5 w-[45%]">
                <label htmlFor="">CCV</label>
                <input
                  className="p-2.5 px-5 bg-blue-50"
                  type="number"
                  placeholder="123"
                />
              </div>
            </div>
          </div>
          <div className=" flex flex-col gap-5 w-[40%]">
            <div className="flex justify-between bg-blue-50 p-2.5" >
              <label htmlFor="">EMI</label>
               <input type="radio" name="payment"  />
               
            </div>
            <div className="flex justify-between bg-blue-50 p-2.5">
              <label htmlFor="">Net Banking</label>
               <input type="radio" name="payment" />
            </div>
            <div className="flex justify-between bg-blue-50 p-2.5">
              <label htmlFor="">Credit/Debit Card</label>
               <input type="radio" name="payment" />
            </div>
            <div className="flex justify-between bg-blue-50 p-2.5" >
              <label htmlFor="">Cash on Delivery/Pay on Delivery</label>
               <input type="radio" name="payment"  />
            </div>
            <div className="w-full">
              <button  className="w-full lg:w-full bg-blue-600 text-white cursor-pointer rounded-xl p-2.5 sm:px-8 sm:py-4
                text-base sm:text-lg md:text-xl font-semibold transition-all duration-300 ease-in-out
               hover:bg-blue-700 hover:scale-[1.02] " >Confirm</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PaymentCart;
