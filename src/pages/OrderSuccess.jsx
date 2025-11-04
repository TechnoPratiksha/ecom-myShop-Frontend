import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import successAnimation from "../assets/Success.json"; // Download JSON below 👇

const OrderSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-white text-center">
      <Lottie
        animationData={successAnimation}
        loop={false}
        className="w-64 h-64 mb-6"
      />
      <h2 className="text-3xl font-bold text-green-600 mb-2">
        Order Placed Successfully 🎉
      </h2>
      <p className="text-gray-600 mb-6">
        Thank you for shopping with us! Redirecting to home...
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition"
      >
        Continue Shopping
      </button>
    </div>
  );
};

export default OrderSuccess;
