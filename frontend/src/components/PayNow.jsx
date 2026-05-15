import axios from "axios";
import { useState } from "react";

function PayNow({ propertyId, className = "", label = "Pay Booking Token" }) {
  const [isPaying, setIsPaying] = useState(false);

  const payNow = async () => {
    const userId = localStorage.getItem("userId");
    const amount = 10000;

    if (!userId) {
      alert("Please login before paying the booking token.");
      return;
    }

    if (!window.Razorpay) {
      alert("Razorpay checkout is not loaded. Please refresh and try again.");
      return;
    }

    try {
      setIsPaying(true);

      const res = await axios.post(
        `http://localhost:8080/payment/create-order?amount=${amount}&userId=${userId}&propertyId=${propertyId}&type=DEPOSIT`
      );

      const order = typeof res.data === "string" ? JSON.parse(res.data) : res.data;
      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_Sdj3OCD7NMhSVH";

      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "The Property Collective",
        description: "Booking Token",
        order_id: order.id,

        handler: async function (response) {
          try {
            await axios.post(
              `http://localhost:8080/payment/verify?paymentId=${response.razorpay_payment_id}&orderId=${response.razorpay_order_id}&signature=${response.razorpay_signature}`
            );

            alert("Payment Successful");
          } catch (error) {
            const message =
              error.response?.data?.message ||
              error.response?.data ||
              "Payment verification failed. Please contact admin.";
            alert(message);
          } finally {
            setIsPaying(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsPaying(false);
          },
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (error) {
      setIsPaying(false);
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Payment could not be started. Please try again.";
      alert(message);
    }
  };

  return (
    <button
      className={`pay-btn ${className}`.trim()}
      type="button"
      onClick={payNow}
      disabled={isPaying}
    >
      <span className="pay-btn-label">{isPaying ? "Processing..." : label}</span>
    </button>
  );
}

export default PayNow;
