import React from "react";

const CartItem = ({ item, onRemove }) => {
  const { product, quantity } = item;

  return (
    <div className="flex items-center justify-between bg-white shadow-sm rounded-2xl p-4 border border-gray-100 hover:shadow-md transition-all duration-200">
      {/* Product Image */}
      <div className="flex items-center gap-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-20 h-20 object-cover rounded-xl border border-gray-200"
        />

        {/* Product Info */}
        <div>
          <h4 className="text-lg font-semibold text-gray-800">
            {product.name}
          </h4>
          <p className="text-gray-500 text-sm mt-1">
            Quantity: <span className="font-medium">{quantity}</span>
          </p>
          <p className="text-indigo-600 font-semibold mt-2 text-base">
            ₹{product.price * quantity}
          </p>
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(product.id)}
        className="px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-xl shadow-sm transition-colors duration-200"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
