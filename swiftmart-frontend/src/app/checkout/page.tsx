'use client';

import useCart from '@/providers/cart/useCart';
import Image from 'next/image';
import { useState } from 'react';
import axios from 'axios';

const CheckoutPage = () => {
  const { cartItems } = useCart();

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    phoneNumber: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
  });

  const [loading, setLoading] = useState(false);  // For loading state
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Handle input change for shipping form
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission and trigger M-Pesa payment
  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const paymentData = {
        phoneNumber: shippingInfo.phoneNumber,  // User's phone number
        amount: total.toFixed(2),               // Total amount for payment
      };

      // Make POST request to STK Push API
      const response = await axios.post('https://swiftmart-backend.onrender.com/api/mpesa/stkPush', paymentData);

      if (response.status === 200) {
        setSuccess('M-Pesa payment request sent! Please complete payment on your phone.');
      } else {
        setError('Failed to initiate M-Pesa payment');
      }
    } catch (error) {
      setError('Error: ' + error.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  // Calculate subtotal and total
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const deliveryFee = 2.5;
  const total = subtotal + deliveryFee;

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-8">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      {/* Shipping & Billing Information */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Shipping & Billing</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={shippingInfo.fullName}
            onChange={handleChange}
            className="border p-3 rounded-md w-full"
          />
          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            value={shippingInfo.phoneNumber}
            onChange={handleChange}
            className="border p-3 rounded-md w-full"
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={shippingInfo.address}
            onChange={handleChange}
            className="border p-3 rounded-md w-full"
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={shippingInfo.city}
            onChange={handleChange}
            className="border p-3 rounded-md w-full"
          />
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={shippingInfo.country}
            onChange={handleChange}
            className="border p-3 rounded-md w-full"
          />
          <input
            type="text"
            name="postalCode"
            placeholder="Postal Code"
            value={shippingInfo.postalCode}
            onChange={handleChange}
            className="border p-3 rounded-md w-full"
          />
        </div>
      </div>

      {/* Order Summary Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b pb-2">
                <div className="flex items-center gap-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={60}
                    height={60}
                    className="rounded-md"
                  />
                  <div>
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold text-sm">
                  ${parseFloat((item.price * item.quantity).toFixed(2))}
                </p>
              </div>
            ))}

            {/* Summary Calculations */}
            <div className="mt-4">
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium text-gray-600">Subtotal:</p>
                <p className="font-medium text-sm">${subtotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium text-gray-600">Delivery Fee:</p>
                <p className="font-medium text-sm">${deliveryFee.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center font-semibold">
                <p className="text-lg">Total:</p>
                <p className="text-lg">${total.toFixed(2)}</p>
              </div>
            </div>
          </div>
        )}

        {/* Payment Section */}
        <div className="mt-6">
          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && <p className="text-green-500 text-sm">{success}</p>}

          <button
            onClick={handleSubmit}
            className="bg-teal-500 text-white py-3 px-6 rounded-md w-full"
            disabled={loading || cartItems.length === 0}
          >
            {loading ? 'Processing Payment...' : 'Proceed to Payment'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
