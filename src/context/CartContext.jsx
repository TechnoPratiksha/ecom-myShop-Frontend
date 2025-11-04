// src/context/CartContext.jsx
import { createContext, useContext, useReducer, useMemo } from "react";
import {
  addToCartAPI,
  getCart,
  removeFromCart,
  clearCart as clearCartAPI,
} from "../api/cartApi";

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case "SET_CART":
      return action.payload;
    case "ADD_TO_CART":
      // ✅ If already in cart, update quantity
      const exists = state.find((item) => item.productId === action.payload.productId);
      if (exists) {
        return state.map((item) =>
          item.productId === action.payload.productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    case "REMOVE_FROM_CART":
      return state.filter((item) => item.productId !== action.payload);
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const userId = "user123"; // static for now

  // 🔹 Load cart from backend
  const loadCart = async () => {
    try {
      const data = await getCart(userId);
      dispatch({ type: "SET_CART", payload: data.items || [] });
    } catch (err) {
      console.error("❌ Error loading cart:", err);
    }
  };

  // 🔹 Add product (syncs with backend)
  const addToCart = async (product) => {
    try {
      const updatedCart = await addToCartAPI(userId, product);
      dispatch({ type: "SET_CART", payload: updatedCart.items });
      console.log(`✅ Added "${product.title}" to cart`);
    } catch (err) {
      console.error("❌ Error adding to cart:", err);
    }
  };

  // 🔹 Remove single product
  const removeFromCartHandler = async (productId) => {
    try {
      const updatedCart = await removeFromCart(userId, productId);
      dispatch({ type: "SET_CART", payload: updatedCart.items });
    } catch (err) {
      console.error("❌ Error removing item:", err);
    }
  };

  // 🔹 Clear full cart
  const clearCart = async () => {
    try {
      await clearCartAPI(userId);
      dispatch({ type: "CLEAR_CART" });
    } catch (err) {
      console.error("❌ Error clearing cart:", err);
    }
  };

  const { totalItems, totalPrice } = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    return { totalItems, totalPrice };
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        loadCart,
        addToCart,
        removeFromCart: removeFromCartHandler,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context)
    throw new Error("useCart must be used within a CartProvider");
  return context;
};
