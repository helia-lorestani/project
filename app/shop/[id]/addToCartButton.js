"use client";

import { useDispatch } from "react-redux";
import { addItemToCart } from "../../../store/cartSlice";

export default function AddToCartButton({ product }) {
  const dispatch = useDispatch();

  const addToCartHandler = () => {
    dispatch(addItemToCart(product));
  };

  return (
    <button
      onClick={addToCartHandler}
      className="bg-accent hover:bg-teal-600 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center space-x-2 transition duration-300 w-full md:w-auto "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      <span>Add To Cart</span>
    </button>
  );
}
