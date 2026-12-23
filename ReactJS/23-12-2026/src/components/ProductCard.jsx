import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/CartSlice";

const ProductCard = ({product}) => {

  const [isFavorite, setIsFavorite] = useState(false);
  const [cartCount, setCartCount] = useState(0);  
  const dispatch = useDispatch()

  return (
    <div className="w-full max-w-[300px] rounded-xl border border-gray-300 bg-white p-[22px] shadow-sm">
      {/* Product Image */}
      <div className="relative h-[258px] w-full overflow-hidden rounded-md bg-[#f5ebe6]">
        <img src={product.imageUrl} alt="" className="h-full w-full object-cover" />

        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 bg-white transition hover:bg-gray-100"
          aria-label="Toggle favorite"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavorite ? "red" : "none"}
            stroke={isFavorite ? "red" : "currentColor"}
            strokeWidth="2"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
            />
          </svg>
        </button>
      </div>

      {/* Category and Rating */}
      <div className="mt-4 flex items-center justify-between">
        <span className="font-semibold text-teal-800"></span>

        <span className="text-[17px] text-gray-600"></span>
      </div>

      {/* Product Name */}
      <h2 className="mt-2 text-[18px] font-bold leading-tight text-[#24211e]">{product.title}</h2>

      {/* Divider */}
      <div className="my-4 border-t border-gray-300"></div>

      {/* Price and Add to Cart */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-[27px] font-bold text-[#24211e]">${product.price}</span>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="flex items-center gap-2 rounded-lg bg-teal-800 px-2 py-1 text-lg font-semibold text-white transition hover:bg-teal-900 active:scale-95"
        >
          {/* Shopping Cart Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 21h.01M18 21h.01M12 4v6m-3-3h6"
            />
          </svg>
          Add
        </button>
      </div>

      {/* Cart Count */}
      {cartCount > 0 && (
        <p className="mt-3 text-sm font-medium text-teal-800">Added to cart:</p>
      )}
      <button className="flex items-center justify-center mt-4 gap-2 rounded-lg bg-teal-800 px-2 py-1 text-lg font-semibold text-white transition hover:bg-teal-900 active:scale-95 w-full ">Details</button>
    </div>
  );
};

export default ProductCard;
