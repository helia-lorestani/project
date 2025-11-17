"use client";

import { useSelector, useDispatch } from "react-redux";
import { removeItemFromCart } from "../../store/cartSlice";
import CartItem from "../../components/CartItem";

export default function CartPage() {
  const cartItems = useSelector((state) => state.cart.items);

  const totalAmount = useSelector((state) => state.cart.totalAmount);
  const dispatch = useDispatch();

  const handleRemoveItem = (id) => {
    dispatch(removeItemFromCart(id));
  };

  return (
    <div className="max-w-4xl mx-auto pt-10 px-4 text-white">
      <h1 className="text-3xl font-bold text-center mb-10 md:mb-16">
        Your Cart
      </h1>

      <div className="max-w-xl mx-auto">
        {cartItems.length === 0 ? (
          <div className="text-center p-10 bg-[#1e293b] rounded-lg">
            <p className="text-xl text-gray-400">Your cart is empty.</p>
            <p className="text-gray-500 mt-2">
              Add some products to continue shopping.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} onRemove={handleRemoveItem} />
            ))}
          </div>
        )}

        {cartItems.length > 0 && (
          <div className="mt-8">
            <hr className="border-t border-gray-700 mb-6" />

            <div className="flex justify-between items-center text-xl font-normal mb-6">
              <span className="text-white">Total</span>

              <span className="text-white font-semibold">
                ${totalAmount.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-end">
              <button className="bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 px-8 rounded transition duration-300">
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
