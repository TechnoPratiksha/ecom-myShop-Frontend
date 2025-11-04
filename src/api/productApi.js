import api from "./api";

export const getProducts = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    return [];
  }
};

export const addToCart = async (userId, item) => {
  try {
    const response = await api.post(`/cart/${userId}`, item);
    return response.data;
  } catch (error) {
    console.error("❌ Error adding to cart:", error);
  }
};
