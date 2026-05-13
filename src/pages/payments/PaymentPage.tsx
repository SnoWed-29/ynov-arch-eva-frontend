import { useState } from "react";
import { paymentService } from "../../services/paymentService";

export default function PaymentPage() {
  const [orderId, setOrderId] =
    useState("");

  const [cardNumber, setCardNumber] =
    useState("");

  const handlePayment = async () => {
    try {
      await paymentService.processPayment(
        orderId,
        cardNumber
      );

      alert("Payment success");
    } catch (err: any) {
      alert(
        err.response?.data?.message
      );
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-6">
          Payment
        </h1>

        <input
          placeholder="Order ID"
          className="border p-3 rounded w-full mb-4"
          value={orderId}
          onChange={(e) =>
            setOrderId(e.target.value)
          }
        />

        <input
          placeholder="Card Number"
          className="border p-3 rounded w-full mb-4"
          value={cardNumber}
          onChange={(e) =>
            setCardNumber(
              e.target.value
            )
          }
        />

        <button
          onClick={handlePayment}
          className="bg-black text-white px-6 py-3 rounded w-full"
        >
          Pay
        </button>
      </div>
    </div>
  );
}