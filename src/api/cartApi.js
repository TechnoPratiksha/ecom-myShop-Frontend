import api from "./api";

// ✅ Get Cart
export const getCart = async (userId) => {
  try {
    const res = await api.get(`/cart/${userId}`);
    return res.data;
  } catch (error) {
    console.error("❌ Error fetching cart:", error);
    return { items: [] };
  }
};

// ✅ Add Item
export const addToCartAPI = async (userId, item) => {
  try {
    const body = {
      productId: item.productId || item.id,
      title: item.title,
      description: item.description,
      price: Number(item.price) || 0,
      image: item.image,
      category: item.category,
      rating: item.rating?.rate || item.rating || 0,
      quantity: 1,
      stock: item.stock || 10,
    };

    const res = await api.post(`/cart/${userId}`, body);
    return res.data;
  } catch (error) {
    console.error("❌ Error adding to cart:", error);
    throw error;
  }
};

// ✅ Remove single item
export const removeFromCart = async (userId, productId) => {
  try {
    const res = await api.delete(`/cart/${userId}/${productId}`);
    return res.data; // ✅ server returns updated cart
  } catch (error) {
    console.error("❌ Error removing item:", error);
    return { items: [] };
  }
};

// ✅ Clear cart
export const clearCart = async (userId) => {
  try {
    const res = await api.delete(`/cart/${userId}`);
    return res.data; // ✅ server returns empty cart
  } catch (error) {
    console.error("❌ Error clearing cart:", error);
    return { items: [] };
  }
};
