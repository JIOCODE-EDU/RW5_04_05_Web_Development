
import React, { useState } from "react";

const initialWishlist = [];

export default function Wishlist() {
  const [wishlist, setWishlist] = useState(initialWishlist);
  const [cart, setCart] = useState([]);

  const removeFromWishlist = (id) => {
    setWishlist((items) => items.filter((item) => item.id !== id));
  };

  const addToCart = (product) => {
    if (!product.stock) return;

    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);

      if (existing) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...items, { ...product, quantity: 1 }];
    });
  };

  const moveAllToCart = () => {
    const availableProducts = wishlist.filter((item) => item.stock);

    setCart((items) => {
      const updated = [...items];

      availableProducts.forEach((product) => {
        const existing = updated.find((item) => item.id === product.id);

        if (existing) {
          existing.quantity += 1;
        } else {
          updated.push({ ...product, quantity: 1 });
        }
      });

      return updated;
    });

    setWishlist((items) => items.filter((item) => !item.stock));
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] text-[#202523]">

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-5 py-10 md:py-14">

        {/* PAGE TITLE */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">

          <div>
            <span className="text-xs font-bold tracking-widest text-[#007768] uppercase">
              Your Favorites
            </span>

            <h1 className="text-3xl md:text-4xl font-bold mt-3">
              My Wishlist
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Keep track of products you love and want to buy.
            </p>

            <p className="text-sm text-gray-500 mt-3">
              {wishlist.length} {wishlist.length === 1 ? "Product" : "Products"} saved
            </p>
          </div>

          {wishlist.some((item) => item.stock) && (
            <button
              onClick={moveAllToCart}
              className="bg-[#006b5e] hover:bg-[#00584e] text-white px-6 py-3 rounded-lg text-sm font-semibold transition"
            >
              Move All to Cart →
            </button>
          )}

        </div>

        {/* CART MESSAGE */}
        {cart.length > 0 && (
          <div className="bg-[#e9f3ef] border border-[#d3e8dd] rounded-lg px-5 py-3 mb-7 text-sm text-[#006b5e]">
            {cart.reduce((sum, item) => sum + item.quantity, 0)} items currently in your demo cart.
            <a href="/cart" className="font-bold underline ml-2">
              View Cart
            </a>
          </div>
        )}

        {/* EMPTY WISHLIST */}
        {wishlist.length === 0 ? (
          <div className="bg-white border border-[#e8e1d9] rounded-2xl py-20 px-5 text-center">

            <div className="w-20 h-20 bg-[#e9f3ef] rounded-full flex items-center justify-center mx-auto text-[#006b5e]">
              <svg className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
              </svg>
            </div>

            <h2 className="text-2xl font-bold mt-6">
              Your wishlist is empty
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Save your favorite products here and find them whenever you need.
            </p>

            <a
              href="/products"
              className="inline-block mt-7 bg-[#006b5e] hover:bg-[#00584e] text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Explore Products
            </a>
          </div>
        ) : (

          <>
            {/* PRODUCT GRID */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {wishlist.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white border border-[#e8e1d9] rounded-xl overflow-hidden hover:shadow-lg transition duration-300"
                >

                  {/* IMAGE */}
                  <div className="relative h-64 bg-[#f3eee8] overflow-hidden">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    {/* STOCK BADGE */}
                    <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full ${
                      product.stock
                        ? "bg-white text-[#006b5e]"
                        : "bg-white text-red-500"
                    }`}>
                      {product.stock ? "In Stock" : "Out of Stock"}
                    </span>

                    {/* REMOVE BUTTON */}
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="absolute top-4 right-4 bg-white w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 hover:bg-red-50 transition shadow-sm"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 7h12M10 11v6m4-6v6M9 7V4h6v3m-8 0 1 13h8l1-13" />
                      </svg>
                    </button>

                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="p-5">

                    <p className="text-xs font-semibold text-[#007768]">
                      {product.category}
                    </p>

                    <h3 className="font-bold text-base mt-2 min-h-12">
                      {product.name}
                    </h3>

                    {/* RATING */}
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-amber-500 text-sm">
                        ★★★★★
                      </span>
                      <span className="text-xs text-gray-500">
                        {product.rating}
                      </span>
                    </div>

                    {/* PRICE */}
                    <div className="flex items-center gap-3 mt-4">
                      <span className="font-bold text-lg">
                        ${product.price.toFixed(2)}
                      </span>

                      <span className="text-sm text-gray-400 line-through">
                        ${product.oldPrice.toFixed(2)}
                      </span>
                    </div>

                    {/* ADD TO CART */}
                    <button
                      onClick={() => addToCart(product)}
                      disabled={!product.stock}
                      className={`w-full mt-5 py-3 rounded-lg text-sm font-semibold transition ${
                        product.stock
                          ? "bg-[#006b5e] hover:bg-[#00584e] text-white"
                          : "bg-gray-100 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      {product.stock ? "Add to Cart →" : "Currently Unavailable"}
                    </button>

                  </div>
                </div>
              ))}

            </div>

            {/* BOTTOM SECTION */}
            <div className="mt-12 bg-white border border-[#e8e1d9] rounded-xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-5">

              <div>
                <h2 className="text-xl font-bold">
                  Looking for something more?
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  Explore our latest collection of premium technology products.
                </p>
              </div>

              <a
                href="/products"
                className="shrink-0 bg-[#006b5e] hover:bg-[#00584e] text-white px-7 py-3 rounded-lg text-sm font-semibold transition"
              >
                Continue Shopping →
              </a>

            </div>
          </>
        )}

      </main>

    </div>
  );
}
