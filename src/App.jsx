// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import OrderSuccess from "./pages/OrderSuccess"; // ✅ Import this
function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-800 font-[Poppins]">
          <Navbar />
          <main className="max-w-7xl mx-auto px-6 py-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/order-success" element={<OrderSuccess />} /> {/* ✅ Add this */}
            </Routes>
          </main>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
