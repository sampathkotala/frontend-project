import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const OrderSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderData = location.state?.orderData;

  // If no order data, redirect to home
  useEffect(() => {
    if (!orderData) {
      navigate('/');
    }
  }, [orderData, navigate]);

  if (!orderData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-xl p-8 md:p-12 text-center">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Order Placed Successfully!</h1>
        <p className="text-gray-600 text-lg mb-8">
          Thank you for your order. We'll prepare it with care and deliver it to you soon.
        </p>

        <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
          <div className="mb-4">
            <span className="text-gray-600">Order ID:</span>
            <span className="ml-2 font-bold text-xl text-primary-600">#{orderData.orderId}</span>
          </div>
          <div className="mb-4">
            <span className="text-gray-600">Customer:</span>
            <span className="ml-2 font-semibold text-gray-800">{orderData.customer.name}</span>
          </div>
          <div className="mb-4">
            <span className="text-gray-600">Phone:</span>
            <span className="ml-2 font-semibold text-gray-800">{orderData.customer.phone}</span>
          </div>
          <div className="mb-4">
            <span className="text-gray-600">Address:</span>
            <span className="ml-2 font-semibold text-gray-800">{orderData.customer.address}</span>
          </div>
          <div className="mb-4">
            <span className="text-gray-600">Payment Method:</span>
            <span className="ml-2 font-semibold text-gray-800">{orderData.paymentMethod}</span>
          </div>
          <div className="pt-4 border-t">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 text-lg">Total Amount:</span>
              <span className="font-bold text-2xl text-primary-600">
                ₹{orderData.totalAmount.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Order Items:</h2>
          <div className="space-y-2">
            {orderData.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white border rounded-lg p-3"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{item.image}</span>
                  <div>
                    <span className="font-semibold text-gray-800">{item.name}</span>
                    <span className="ml-2 text-gray-600 text-sm">× {item.qty}</span>
                  </div>
                </div>
                <span className="font-semibold text-gray-800">₹{item.total}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/menu')}
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all shadow-md hover:shadow-lg"
          >
            Order More
          </button>
          <button
            onClick={() => navigate('/')}
            className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
          >
            Go Home
          </button>
        </div>

        <p className="mt-8 text-gray-500 text-sm">
          Your order details have been saved. You can track your order using the Order ID.
        </p>
      </div>
    </div>
  );
};

export default OrderSuccess;

