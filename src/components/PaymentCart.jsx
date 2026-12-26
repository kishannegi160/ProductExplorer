
import React, { useContext, useEffect, useRef, useState } from "react";
import { shopContext } from "../context/ShopContext";
import { toast } from "react-toastify";

function PaymentCart() {

  const { totalQty, totalAmount, cartData } = useContext(shopContext);

  const paymentFormRef = useRef(null);

  // const [showPaymentButton, setShowPaymentButton] =
  //   useState(false);

  const [paymentDetail, setPaymentDetail] = useState({
    firstName: "",
    lastName: "",
    address: "",
    contact: "",
    city: "",
    state: "",
    paymentMethod: "",
  });

  // Handle input changes
  function handleChange(e) {

    const { name, value } = e.target;

    setPaymentDetail((prev) => ({
      ...prev,
      [name]: value,
    }));

    // setShowPaymentButton(false);
  }
   

  // SINGLE PAYMENT BUTTON FUNCTION
  const handlePayment = (event) => {
    event.preventDefault()
    console.log(paymentDetail)
    console.log(totalAmount)


    if ( paymentDetail.paymentMethod === "COD") {

      console.log("User Details:", userData);
      console.log("Order:", cart);

      alert("Order Placed with Cash on Delivery");

    } else if (paymentDetail.paymentMethod === "razorpay") {
      console.log("WORKING")
      openRazorpay();

    } else {

      alert("Please select payment method");

    }
  };

  // RAZORPAY FUNCTION
  const openRazorpay = () => {
    console.log("OPEN")

    const options = {
      key: "rzp_test_UFmOhqmj9osOXy",
      amount: totalAmount * 100,
      currency: "INR",

      name: "My E-commerce Store",
      description: "Order Payment",

      prefill: {
        name: paymentDetail.firstName,
        email: paymentDetail.lastName,
        contact:paymentDetail.contact,

      },

      notes: {
        address: paymentDetail.address
      },

      handler: function (response) {

        console.log("Payment ID:",
          response.razorpay_payment_id);

        alert("Payment Successful!");
      },
      theme: {
          color: "#3399cc"
        }
      };
      const razorpay = new window.Razorpay(options);
      console.log(razorpay.open())
      razorpay.open();
    

  }

  // Load Razorpay Payment Button
  // useEffect(() => {

  //   if (!showPaymentButton) return;

  //   const paymentForm = paymentFormRef.current;

  //   if (!paymentForm) return;

  //   paymentForm.innerHTML = "";

  //   const script = document.createElement("script");

  //   script.src =
  //     "https://checkout.razorpay.com/v1/payment-button.js";

  //   script.async = true;

  //   // Replace with your actual Razorpay Payment Button ID
  //   script.dataset.payment_button_id =
  //     "YOUR_PAYMENT_BUTTON_ID";

  //   paymentForm.appendChild(script);

  //   return () => {
  //     paymentForm.innerHTML = "";
  //   };

  // }, [showPaymentButton]);

  // Handle form submission
  // function handleSubmit(e) {

  //   e.preventDefault();

  //   if (!paymentDetail.paymentMethod) {

  //     toast.error("Please select a payment method");

  //     return;
  //   }

  //   if (cartData.length === 0 || totalAmount <= 0) {

  //     toast.error("Your cart is empty");

  //     return;
  //   }

  //   if (paymentDetail.paymentMethod === "razorpay") {

  //     setShowPaymentButton(true);

  //     toast.info("Click Razorpay button to continue");

  //   } else if (paymentDetail.paymentMethod === "cod") {

  //     setShowPaymentButton(false);

  //     toast.success("Cash on Delivery selected");

  //     console.log("COD Order Details:", {
  //       ...paymentDetail,
  //       totalQty,
  //       totalAmount,
  //       cartData,
  //     });

  //     // Add your COD order functionality here
  //   }
  // }

  return (

    <div className="flex flex-col gap-5 mt-[90px] px-3 sm:px-5 lg:px-20 xl:px-40">

      <form
        onSubmit={handlePayment}
        className="flex flex-col gap-8 font-semibold bg-blue-100
        p-4 sm:p-6 md:p-8 lg:p-10 justify-between
        rounded-2xl shadow-2xl box-border w-full"
      >

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16 w-full">

          {/* DELIVERY DETAILS */}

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

            {/* Contact */}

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


          {/* PAYMENT METHODS */}

          <div className="flex flex-col gap-5 w-full lg:w-[40%] min-w-0">

            <h1 className="text-xl sm:text-2xl font-bold text-blue-800 mb-2">
              Payment Methods
            </h1>

            {/* Razorpay */}

            <label
              className="flex justify-between items-center gap-3
              bg-blue-50 p-3 rounded-lg cursor-pointer
              hover:bg-blue-200 transition"
            >

              <span>Online Payment (Razorpay)</span>

              <input
                type="radio"
                name="paymentMethod"
                value="razorpay"
                checked={paymentDetail.paymentMethod === "razorpay"}
                onChange={handleChange}
                required
              />

            </label>


            {/* Cash on Delivery */}

            <label
              className="flex justify-between items-center gap-3
              bg-blue-50 p-3 rounded-lg cursor-pointer
              hover:bg-blue-200 transition"
            >

              <span className="text-sm sm:text-base">
                Cash on Delivery/Pay on Delivery
              </span>

              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={paymentDetail.paymentMethod === "cod"}
                onChange={handleChange}
              />

            </label>


            {/* TOTAL DETAILS */}

            <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">

              <h1
                className="bg-blue-200 px-2 py-2 sm:px-3 sm:py-2
                text-sm sm:text-base rounded-lg text-center flex-1"
              >
                Total Items : {totalQty}
              </h1>

              <h1
                className="bg-blue-200 px-2 py-2 sm:px-3 sm:py-2
                text-sm sm:text-base rounded-lg text-center flex-1"
              >
                Total Amount : ₹{totalAmount}
              </h1>

            </div>

          </div>

        </div>


        {/* CONFIRM BUTTON */}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white cursor-pointer
          rounded-xl p-3 sm:py-4 text-base sm:text-lg md:text-xl
          font-semibold transition-all duration-300
          hover:bg-blue-700 hover:scale-[1.02] active:scale-95"
        >
          Confirm
        </button>

      </form>


      {/* RAZORPAY PAYMENT BUTTON */}

    {/* {showPaymentButton && (

        <div className="flex flex-col items-center gap-4
        bg-blue-50 p-5 sm:p-7 rounded-xl shadow-lg">

          <h1 className="text-lg sm:text-xl font-bold text-blue-800">
            Complete Your Payment
          </h1>

          <p className="text-sm text-gray-600">
            Click below to continue with Razorpay.
          </p>

          <form ref={paymentFormRef}></form>

        </div>

      )} */}

    </div>

  );
}

export default PaymentCart;
