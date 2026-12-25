import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  clearCart,
  increaseQty,
  decreaseQty,
} from "../features/CartSlice";

const initialCart = [];

export default function Cart() {

  const [cartItems, setCartItems] = useState(initialCart);

  const cart = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();

  console.log("cart", cart);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0,
  );

  const shipping = subtotal >= 250 || subtotal === 0 ? 0 : 12;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-[#f8f5f0] text-[#202523]">
      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-5 py-10 md:py-14">
        {/* PAGE TITLE */}
        <div className="mb-10">
          <span className="text-xs font-bold tracking-widest text-[#007768] uppercase">
            Your Shopping Bag
          </span>

          <h1 className="text-3xl md:text-4xl font-bold mt-3">Shopping Cart</h1>

          <p className="text-sm text-gray-500 mt-2">
            Review your selected products before checkout.
          </p>
        </div>

        {cart.length === 0 ? (
          /* EMPTY CART */
          <div className="bg-white border border-[#e8e1d9] rounded-2xl py-20 px-5 text-center">
            <div className="w-20 h-20 bg-[#e9f3ef] rounded-full flex items-center justify-center mx-auto text-[#006b5e]">
              <svg
                className="w-9 h-9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l2.5 12h11L21 7H6M10 20h.01M18 20h.01"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold mt-6">Your cart is empty</h2>

            <p className="text-gray-500 text-sm mt-2">
              Looks like you haven't added anything to your cart yet.
            </p>

            <a
              href="/products"
              className="inline-block mt-7 bg-[#006b5e] hover:bg-[#00584e] text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Explore Products
            </a>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* CART ITEMS */}
            <div className="lg:col-span-2 space-y-5">
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-lg">
                  Cart Items ({cart.length})
                </h2>
                <div className="flex">

                <button className="block text-center w-full bg-[#006b5e] hover:bg-[#00584e] text-white font-semibold p-2 rounded-lg transition" onClick={() => dispatch(clearCart())}>Clear Cart</button>
                </div>
              </div>

              <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                  <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
                    <tr>
                      <th scope="col" className="px-16 py-3">
                        <span className="sr-only">Image</span>
                      </th>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Product
                      </th>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Qty
                      </th>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Price
                      </th>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => {
                      return (
                        <tr
                          key={item.id}
                          className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                        >
                          <td className="p-4">
                            <img
                              src={item.image}
                              className="w-16 md:w-24 max-w-full max-h-full"
                              alt="Apple Watch"
                            />
                          </td>
                          <td className="px-6 py-4 font-semibold text-heading">
                            {item.title}
                          </td>
                          <td className="px-6 py-4">
                            <form className="max-w-xs mx-auto">
                              <label
                                htmlFor="counter-input-1"
                                className="sr-only"
                              >
                                Choose quantity:
                              </label>
                              <div className="relative flex items-center">
                                <button
                                  type="button"
                                  id="decrement-button-1"
                                  data-input-counter-decrement="counter-input-1"
                                  className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                                  onClick={() => dispatch(decreaseQty(item.id))}
                                >
                                  <svg
                                    className="w-3 h-3 text-heading"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={24}
                                    height={24}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      stroke="currentColor"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M5 12h14"
                                    />
                                  </svg>
                                </button>
                                <input
                                  type="text"
                                  id="counter-input-1"
                                  data-input-counter=""
                                  className="shrink-0 text-heading border-0 bg-transparent text-sm font-normal focus:outline-none focus:ring-4 focus:ring-brand-medium max-w-[2.5rem] text-center"
                                  placeholder=""
                                  defaultValue={item.qty}
                                  required=""
                                  value={item.qty}
                                />
                                <button
                                  type="button"
                                  id="increment-button-1"
                                  data-input-counter-increment="counter-input-1"
                                  className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                                  onClick={() => dispatch(increaseQty(item.id))}
                                >
                                  <svg
                                    className="w-3 h-3 text-heading"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={24}
                                    height={24}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      stroke="currentColor"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M5 12h14m-7 7V5"
                                    />
                                  </svg>
                                </button>
                              </div>
                            </form>
                          </td>
                          <td className="px-6 py-4 font-semibold text-heading">
                            ${item.price * item.qty}
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => dispatch(removeFromCart(item.id))}
                              className="font-medium text-fg-danger hover:underline"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* CONTINUE SHOPPING */}
              <a
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#006b5e] hover:underline pt-2"
              >
                <span>←</span> Continue Shopping
              </a>
            </div>

            {/* ORDER SUMMARY */}
            <div className="bg-white border border-[#e8e1d9] rounded-xl p-6 lg:sticky lg:top-8">
              <h2 className="text-xl font-bold">Order Summary</h2>

              <p className="text-xs text-gray-500 mt-1">
                Review your order details.
              </p>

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

                <div className="border-t border-[#eeeae4] pt-5 flex justify-between items-center">
                  <span className="font-bold text-lg">Total</span>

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
