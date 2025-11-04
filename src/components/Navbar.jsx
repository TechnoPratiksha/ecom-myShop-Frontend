import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-indigo-600 flex items-center gap-2 hover:text-indigo-700 transition-colors"
        >
          🛍️ <span>My E-Shop</span>
        </Link>

        {/* Nav Links */}
        <ul className="flex items-center gap-8 text-gray-700 font-medium">
          <li>
            <Link
              to="/"
              className={`hover:text-indigo-600 transition-colors ${
                location.pathname === "/" ? "text-indigo-600 font-semibold" : ""
              }`}
            >
              Products
            </Link>
          </li>

          <li>
            <Link
              to="/cart"
              className={`hover:text-indigo-600 transition-colors ${
                location.pathname === "/cart"
                  ? "text-indigo-600 font-semibold"
                  : ""
              }`}
            >
              Cart 🛒
            </Link>
          </li>
        </ul>

        {/* Profile / Login Button (optional placeholder) */}
        <div>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition-all duration-200">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
