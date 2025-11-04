// src/pages/Home.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:8081/api/products");
        if (Array.isArray(res.data)) {
          setProducts(res.data);
        } else {
          console.error("Unexpected product response:", res.data);
          setProducts([]);
        }
      } catch (err) {
        console.error("❌ Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* 🛍️ Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
          Welcome to <span className="text-indigo-600">My E-Shop</span>
        </h1>
        <p className="text-gray-600 text-lg">
          Discover premium products, exclusive offers, and unbeatable deals — all in one place.
        </p>
      </div>

      {/* 🧱 Product Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-16 grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 p-5 flex flex-col"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-56 object-contain rounded-lg mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-800 mb-1 line-clamp-1">
              {product.title}
            </h3>
            <p className="text-indigo-600 font-semibold mb-2">₹{product.price}</p>
            <p className="text-gray-500 text-sm flex-1 line-clamp-3">
              {product.description}
            </p>

            <button
              onClick={() => {
                addToCart(product);

                // ✅ Popup alert
                Swal.fire({
                  title: "Added to Cart!",
                  text: `"${product.title}" has been added successfully`,
                  imageUrl: product.image,
                  imageWidth: 120,
                  imageHeight: 120,
                  imageAlt: product.title,
                  icon: "success",
                  confirmButtonText: "OK",
                  confirmButtonColor: "#4F46E5",
                });
              }}
              className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-xl transition-colors"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
