
import React, { useState } from "react";

const initialCart = [];

export default function Cart() {
  const [cartItems, setCartItems] = useState(initialCart);
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(false);

  const updateQuantity = (id, amount) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const discount = appliedCoupon ? subtotal * 0.1 : 0;
  const shipping = subtotal >= 250 || subtotal === 0 ? 0 : 12;
  const total = subtotal - discount + shipping;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "MONO10") {
      setAppliedCoupon(true);
    } else {
      setAppliedCoupon(false);
      alert("Invalid coupon code!");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] text-[#202523]">

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-5 py-10 md:py-14">

        {/* PAGE TITLE */}
        <div className="mb-10">
          <span className="text-xs font-bold tracking-widest text-[#007768] uppercase">
            Your Shopping Bag
          </span>

          <h1 className="text-3xl md:text-4xl font-bold mt-3">
            Shopping Cart
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Review your selected products before checkout.
          </p>
        </div>

        {cartItems.length === 0 ? (
          /* EMPTY CART */
          <div className="bg-white border border-[#e8e1d9] rounded-2xl py-20 px-5 text-center">
            <div className="w-20 h-20 bg-[#e9f3ef] rounded-full flex items-center justify-center mx-auto text-[#006b5e]">
              <svg className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2.5 12h11L21 7H6M10 20h.01M18 20h.01" />
              </svg>
            </div>

            <h2 className="text-2xl font-bold mt-6">
              Your cart is empty
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Looks like you haven't added anything to your cart yet.
            </p>

            <a href="/products" className="inline-block mt-7 bg-[#006b5e] hover:bg-[#00584e] text-white px-8 py-3 rounded-lg font-semibold transition">
              Explore Products
            </a>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8 items-start">

            {/* CART ITEMS */}
            <div className="lg:col-span-2 space-y-5">

              <div className="flex justify-between items-center">
                <h2 className="font-bold text-lg">
                  Cart Items ({cartItems.length})
                </h2>

                <span className="text-xs text-gray-500">
                  Price in USD
                </span>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#e8e1d9] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5"
                >

                  {/* PRODUCT IMAGE */}
                  <div className="w-full sm:w-36 h-40 sm:h-36 bg-[#f3eee8] rounded-lg overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="flex-1 flex flex-col justify-between">

                    <div className="flex justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#007768] font-semibold">
                          {item.category}
                        </p>

                        <h3 className="font-bold text-lg mt-2">
                          {item.name}
                        </h3>

                        <p className="text-xs text-gray-500 mt-2">
                          Color: {item.color}
                        </p>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-gray-400 hover:text-red-500 transition h-fit"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 7h12M10 11v6m4-6v6M9 7V4h6v3m-8 0 1 13h8l1-13" />
                        </svg>
                      </button>
                    </div>

                    <div className="flex justify-between items-end mt-5">

                      {/* QUANTITY */}
                      <div className="flex items-center border border-[#deded9] rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="px-3 py-2 hover:text-[#006b5e]"
                        >
                          −
                        </button>

                        <span className="px-3 text-sm font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="px-3 py-2 hover:text-[#006b5e]"
                        >
                          +
                        </button>
                      </div>

                      {/* PRICE */}
                      <div className="text-right">
                        <p className="font-bold text-lg">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-400 line-through">
                          ${(item.oldPrice * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              ))}

              {/* CONTINUE SHOPPING */}
              <a href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-[#006b5e] hover:underline pt-2">
                <span>←</span> Continue Shopping
              </a>

            </div>

            {/* ORDER SUMMARY */}
            <div className="bg-white border border-[#e8e1d9] rounded-xl p-6 lg:sticky lg:top-8">

              <h2 className="text-xl font-bold">
                Order Summary
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Review your order details.
              </p>

              {/* COUPON */}
              <div className="mt-7">
                <label className="text-sm font-semibold block mb-2">
                  Promo Code
                </label>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Enter code"
                    className="min-w-0 flex-1 px-3 py-3 border border-[#deded9] rounded-lg outline-none focus:border-[#007768] text-sm"
                  />

                  <button
                    onClick={applyCoupon}
                    className="bg-[#e9f3ef] text-[#006b5e] px-4 rounded-lg text-sm font-bold hover:bg-[#dcece5] transition"
                  >
                    Apply
                  </button>
                </div>

                {appliedCoupon && (
                  <p className="text-xs text-green-700 mt-2">
                    MONO10 applied! 10% discount added.
                  </p>
                )}
              </div>

              {/* PRICE BREAKDOWN */}
              <div className="border-t border-[#eeeae4] mt-7 pt-5 space-y-4 text-sm">

                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between text-green-700">
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>

                <div className="border-t border-[#eeeae4] pt-5 flex justify-between items-center">
                  <span className="font-bold text-lg">
                    Total
                  </span>

                  <span className="font-bold text-2xl text-[#006b5e]">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* CHECKOUT */}
              <a
                href="/checkout"
                className="block text-center w-full bg-[#006b5e] hover:bg-[#00584e] text-white font-semibold py-4 rounded-lg mt-7 transition"
              >
                Proceed to Checkout →
              </a>

              {/* PAYMENT INFO */}
              <div className="mt-6 space-y-3">

                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="text-[#006b5e]">✓</span>
                  Secure checkout and payment
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="text-[#006b5e]">✓</span>
                  Easy returns and customer support
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="text-[#006b5e]">✓</span>
                  Free shipping on orders above $250
                </div>

              </div>
            </div>

          </div>
        )}
      </main>

    </div>
  );
}
