const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
      <div className="p-4">
        <img
          src={product.image || "/fallback.png"} // ✅ correct field
          alt={product.title}
          className="w-full h-52 object-contain rounded-lg mb-4"
          onError={(e) => (e.target.src = "/fallback.png")} // fallback if image fails
        />

        <h3 className="text-gray-800 font-semibold text-lg truncate">
          {product.title}
        </h3>

        <p className="text-gray-500 text-sm mt-1 line-clamp-2">
          {product.description}
        </p>

        <p className="text-indigo-600 font-bold mt-3 text-lg">
          ₹{product.price}
        </p>
      </div>

      <button
        onClick={() => onAdd(product)}
        className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-b-2xl font-medium transition-all"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
