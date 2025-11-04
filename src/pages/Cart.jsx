import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, clearCart, removeFromCart } from "../api/cartApi";
import Loader from "../components/Loader";

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();
  const userId = "user123";

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCart(userId);
        console.log("🛒 Cart data from backend:", data);
        setCart(data);
      } catch (err) {
        console.error("❌ Error fetching cart:", err);
        setCart({ items: [] });
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, []);

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(userId, productId);
      setCart((prev) => ({
        ...prev,
        items: prev.items.filter(
          (item) => item.product?.id !== productId && item.id !== productId
        ),
      }));
    } catch (err) {
      console.error("❌ Error removing item:", err);
    }
  };

  const handleClear = async () => {
    try {
      await clearCart(userId);
      setCart({ items: [] });
    } catch (err) {
      console.error("❌ Error clearing cart:", err);
    }
  };

  // ✅ New checkout handler
  const handleCheckout = () => {
    setProcessing(true);
    setTimeout(() => {
      navigate("/order-success");
    }, 2000); // simulate payment process delay
  };

  if (loading) return <Loader />;

  const validCart = cart?.items || [];

  const total = validCart.reduce((acc, item) => {
    const price = item.price || item.product?.price || 0;
    const quantity = item.quantity || 1;
    return acc + price * quantity;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Your Shopping Cart 🛒
        </h2>

        {validCart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {validCart.map((item) => {
                const product = item.product || item;
                return (
                  <div
                    key={product.id}
                    className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100"
                  >
                    <div className="flex items-center space-x-4">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-20 h-20 object-contain rounded-lg"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {product.title}
                        </h3>
                        <p className="text-gray-500 text-sm">
                          ₹{product.price} × {item.quantity || 1}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemove(product.id)}
                      className="text-red-500 hover:text-red-600 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Cart Summary */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-8 h-fit">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Order Summary
              </h3>
              <div className="flex justify-between text-gray-600 mb-2">
                <span>Subtotal</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 mb-2">
                <span>Shipping</span>
                <span>₹49.00</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between text-lg font-semibold text-gray-800 mb-6">
                <span>Total</span>
                <span>₹{(total + 49).toFixed(2)}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={processing}
                className={`w-full py-3 text-white font-medium rounded-xl transition-colors duration-200 ${
                  processing
                    ? "bg-indigo-400 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                {processing ? "Processing..." : "Proceed to Checkout"}
              </button>
              <button
                onClick={handleClear}
                className="w-full mt-3 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-xl transition-colors duration-200"
              >
                Clear Cart
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold text-gray-700 mb-3">
              Your cart is empty 🛍️
            </h3>
            <p className="text-gray-500">Start adding some amazing products!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
