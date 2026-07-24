"use client";

import { useState } from "react";
import OrderConfirmed from "../../components/order-status/order-confirmed";
import OrderSubmitted from "../../components/order-status/order-submitted";

const OrderStatus = () => {
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleRefresh = () => {
    // In a real app this would call an API to check order status.
    // For this UI demo, toggling to confirmed view simulates the updated status.
    setIsConfirmed(true);
  };

  return (
    <main className="bg-gray-100 min-h-[80vh] pb-20 lg:pb-28">
      <div className="max-w-5xl mx-auto py-20">
        <h1 className="text-5xl font-bold text-center mb-11">Order Status</h1>
      </div>
      {isConfirmed ? <OrderConfirmed /> : <OrderSubmitted onRefresh={handleRefresh} />}
    </main>
  );
};

export default OrderStatus;
