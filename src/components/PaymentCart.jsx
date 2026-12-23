
import React, { useContext, useState } from "react";
import { shopContext } from "../context/ShopContext";

function PaymentCart() {
  const { totalQty, totalAmount } = useContext(shopContext);

  const [paymentDetail, setPaymentDetail] = useState({
    firstName: "",
    lastName: "",
    address: "",
    contact: "",
    city: "",
    state: "",
    payment: "",
  });

  // Handle input changes
  function handleChange(e) {
    
    const { name, value } = e.target;
    console.log(name ,value)

    setPaymentDetail((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();

    

    console.log("Payment Details:", paymentDetail);
    console.log("Total Items:", totalQty);
    console.log("Total Amount:", totalAmount);
  }

  return (
    <div className="flex flex-col gap-5 mt-[90px] px-3 sm:px-5 lg:px-20 xl:px-40">

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-8 font-semibold bg-blue-100
        p-4 sm:p-6 md:p-8 lg:p-10 justify-between
        rounded-2xl shadow-2xl box-border w-full"
      >

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16 w-full">

          {/* Delivery Details */}
          <div className="flex flex-col gap-5 w-full lg:w-[55%] min-w-0">

            <h1 className="text-xl sm:text-2xl font-bold text-blue-800">
              Delivery Details
            </h1>

            {/* First Name and Last Name */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full">

              <div className="flex flex-col gap-2.5 w-full sm:w-1/2 min-w-0">
                <label>First Name</label>

                <input
                  name="firstName"
                  value={paymentDetail.firstName}
                  onChange={handleChange}
                  className="w-full min-w-0 p-2.5 px-3 bg-blue-50 rounded-lg
                  outline-none focus:ring-2 focus:ring-blue-400"
                  type="text"
                  placeholder="First Name"
                  required
                />
              </div>

              <div className="flex flex-col gap-2.5 w-full sm:w-1/2 min-w-0">
                <label>Last Name</label>

                <input
                  name="lastName"
                  value={paymentDetail.lastName}
                  onChange={handleChange}
                  className="w-full p-2.5 px-5 bg-blue-50 rounded-lg
                  outline-none focus:ring-2 focus:ring-blue-400"
                  type="text"
                  placeholder="Last Name"
                  required
                />
              </div>

            </div>

            {/* Address */}
            <div className="flex flex-col gap-2.5">
              <label>Delivery Address</label>

              <input
                name="address"
                value={paymentDetail.address}
                onChange={handleChange}
                className="w-full p-2.5 px-5 bg-blue-50 rounded-lg
                outline-none focus:ring-2 focus:ring-blue-400"
                type="text"
                placeholder="Enter your address"
                required
              />
            </div>

            {/* Contact Number */}
            <div className="flex flex-col gap-2.5">
              <label>Contact Number</label>

              <input
                name="contact"
                value={paymentDetail.contact}
                onChange={handleChange}
                className="w-full p-2.5 px-5 bg-blue-50 rounded-lg
                outline-none focus:ring-2 focus:ring-blue-400"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="Enter your number"
                required
              />
            </div>

            {/* City and State */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full">

              <div className="flex flex-col gap-2.5 w-full sm:w-1/2 min-w-0">
                <label>City</label>

                <input
                  name="city"
                  value={paymentDetail.city}
                  onChange={handleChange}
                  className="w-full min-w-0 p-2.5 px-3 bg-blue-50 rounded-lg
                  outline-none focus:ring-2 focus:ring-blue-400"
                  type="text"
                  placeholder="City"
                  required
                />
              </div>

              <div className="flex flex-col gap-2.5 w-full sm:w-1/2 min-w-0">
                <label>State</label>

                <input
                  name="state"
                  value={paymentDetail.state}
                  onChange={handleChange}
                  className="w-full p-2.5 px-5 bg-blue-50 rounded-lg
                  outline-none focus:ring-2 focus:ring-blue-400"
                  type="text"
                  placeholder="State"
                  required
                />
              </div>

            </div>
          </div>

          {/* Payment Methods */}
          <div className="flex flex-col gap-5 w-full lg:w-[40%] min-w-0">

            <h1 className="text-xl sm:text-2xl font-bold text-blue-800 mb-2">
              Payment Methods
            </h1>

            {/* EMI */}
            <label className="flex justify-between items-center gap-3
            bg-blue-50 p-3 rounded-lg cursor-pointer hover:bg-blue-200 transition">
              EMI
              <input
                type="radio"
                name="payment"
                value="EMI"
                checked={paymentDetail.payment === "EMI"}
                onChange={handleChange}
                required
              />
            </label>

            {/* Net Banking */}
            <label className="flex justify-between items-center gap-3
            bg-blue-50 p-3 rounded-lg cursor-pointer hover:bg-blue-200 transition">
              Net Banking
              <input
                type="radio"
                name="payment"
                value="Net Banking"
                checked={paymentDetail.payment === "Net Banking"}
                onChange={handleChange}
              />
            </label>

            {/* Credit/Debit Card */}
            <label className="flex justify-between items-center gap-3
            bg-blue-50 p-3 rounded-lg cursor-pointer hover:bg-blue-200 transition">
              Credit/Debit Card
              <input
                type="radio"
                name="payment"
                value="Credit/Debit Card"
                checked={paymentDetail.payment === "Credit/Debit Card"}
                onChange={handleChange}
              />
            </label>

            {/* Cash on Delivery */}
            <label className="flex justify-between items-center gap-3
            bg-blue-50 p-3 rounded-lg cursor-pointer hover:bg-blue-200 transition">
              <span className="text-sm sm:text-base">
                Cash on Delivery/Pay on Delivery
              </span>

              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={paymentDetail.payment === "Cash on Delivery"}
                onChange={handleChange}
              />
            </label>

            {/* Total Details */}
            <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">

              <h1 className="bg-blue-200 px-2 py-2 sm:px-3 sm:py-2
              text-sm sm:text-base rounded-lg text-center flex-1">
                Total Items : {totalQty}
              </h1>

              <h1 className="bg-blue-200 px-2 py-2 sm:px-3 sm:py-2
              text-sm sm:text-base rounded-lg text-center flex-1">
                Total Amount : ${totalAmount}
              </h1>

            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white cursor-pointer  rounded-xl p-3 sm:py-4 text-base sm:text-lg md:text-xl
          font-semibold transition-all duration-300 ease-in-out hover:bg-blue-700 hover:scale-[1.02] active:scale-95"
        >
          Confirm
        </button>

      </form>
    </div>
  );
}

export default PaymentCart;
