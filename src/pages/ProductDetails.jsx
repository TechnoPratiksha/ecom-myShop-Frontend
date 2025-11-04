import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/productApi";
import { addToCart } from "../api/cartApi";
import Loader from "../components/Loader";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const userId = "user123";

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProductById(id);
      setProduct(data);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    await addToCart(userId, { productId: product.id, quantity: 1 });
    alert(`${product.name} added to cart`);
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: Image */}
        <div className="flex justify-center items-center">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-80 h-80 object-contain rounded-xl"
          />
        </div>

        {/* Right: Product Info */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

          <div className="flex items-center mb-4">
            <span className="text-2xl font-semibold text-indigo-600">
              ₹{product.price}
            </span>
            <span className="ml-3 text-sm text-gray-500">
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <div className="flex items-center space-x-2 mb-6">
            <span className="text-yellow-400 text-lg">⭐</span>
            <span className="text-gray-700 font-medium">
              {product.rating} / 5
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl transition-all"
          >
            Add to Cart
          </button>

          <div className="mt-8 border-t pt-4">
            <h4 className="font-semibold text-gray-700 mb-2">Category:</h4>
            <p className="text-gray-500">{product.category}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
