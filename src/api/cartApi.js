// src/api/cartApi.js
import api from "./api";

// ✅ Get the user's cart
export const getCart = async (userId) => {
  try {
    const res = await api.get(`/cart/${userId}`);
    return res.data;
  } catch (error) {
    console.error("❌ Error fetching cart:", error);
    return { items: [] };
  }
};

// ✅ Add a product to the user's cart
export const addToCartAPI = async (userId, item) => {
  try {
    const body = {
      productId: item.id,          // backend expects this
      title: item.title,
      description: item.description,
      price: item.price,
      image: item.image,
      category: item.category,
      rating: item.rating?.rate || item.rating || 0,
      quantity: 1,
      stock: item.stock || 10,     // fallback if stock missing
    };

    const res = await api.post(`/cart/${userId}`, body);
    return res.data;
  } catch (error) {
    console.error("❌ Error adding to cart:", error);
    throw error;
  }
};

// ✅ Remove a specific item from cart
export const removeFromCart = async (userId, productId) => {
  try {
    await api.delete(`/cart/${userId}/${productId}`);
  } catch (error) {
    console.error("❌ Error removing item:", error);
  }
};

// ✅ Clear the user's cart
export const clearCart = async (userId) => {
  try {
    await api.delete(`/cart/${userId}`);
  } catch (error) {
    console.error("❌ Error clearing cart:", error);
  }
};
