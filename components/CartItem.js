import React from "react";
const CartItem = ({ item, onRemove }) => {
  const { id, name, price, imageUrl, category, quantity } = item;

  return (
    <div className="flex items-start justify-between py-4">
      <div className="flex items-start space-x-4">
        <div className="w-20 h-20 flex-shrink-0 bg-gray-700 rounded overflow-hidden">
          <div
            className="w-20 h-20 object-cover"
            style={{
              backgroundImage: `url(${imageUrl || "/placeholder-product.png"})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>

        <div className="flex flex-col justify-start">
          <h3 className="text-base font-semibold text-white">{name}</h3>
          <p className="text-sm text-gray-400 uppercase">
            {category || "Unknown"}
          </p>
          <p className="text-lg font-bold text-gray-300">${price.toFixed(2)}</p>
        </div>
      </div>

      <button
        onClick={() => onRemove(id)}
        className="text-gray-500 hover:text-red-500 transition duration-150 p-2"
        aria-label={`Remove ${name} from cart`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
};

export default CartItem;
