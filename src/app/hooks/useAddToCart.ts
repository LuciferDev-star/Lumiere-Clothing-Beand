import { useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import { ProductListing, toCartItem } from "../utils/products";

export function useAddToCart() {
  const navigate = useNavigate();
  const { addItem } = useCart();

  const addAndGoToCart = (product: ProductListing) => {
    addItem(toCartItem(product));
    navigate("/cart");
  };

  return { addItem, addAndGoToCart };
}
