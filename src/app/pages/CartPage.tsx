import { useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import { useAddToCart } from "../hooks/useAddToCart";
import { Minus, Plus } from "lucide-react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import {
  cartThumbFrame,
  imageAspectPortrait,
  imageFill,
  pageContainer,
  pageTitle,
  productGrid,
} from "../styles/layout";

import {
  recommendProduct1,
  recommendProduct2,
  recommendProduct3,
  recommendProduct4,
} from "../assets/CartImages";
export default function CartPage() {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const { addAndGoToCart } = useAddToCart();

  const recommendedProducts = [
    { id: "r1", name: "Oversized Linen Shirt", color: "PURE WHITE", price: 420, image: recommendProduct1 },
    { id: "r2", name: "Velvet Grace Blazer", color: "DEEP MAROON", price: 850, image: recommendProduct2 },
    { id: "r3", name: "Luxe Knit Sweater", color: "ROSE TAUPE", price: 420, image: recommendProduct3 },
    { id: "r4", name: "Velvet Grace Blazer", color: "DEEP MAROON", price: 420, image: recommendProduct4 },
  ];

  const taxes = 0;
  const total = subtotal + taxes;
  const isEmpty = items.length === 0;

  return (
    <>
      <SiteHeader />

      <div className={`${pageContainer} py-8 sm:py-10 md:py-12`}>
        <div className="mb-6 sm:mb-8">
          <h1 className={`${pageTitle} mb-2`}>SHOPPING BAG</h1>
          <p className="font-['Inter',sans-serif] text-[14px] text-gray-600">
            {items.length} ITEM{items.length === 1 ? "" : "S"} IN YOUR ARCHIVE
          </p>
        </div>

        {isEmpty ? (
          <div className="py-20 text-center">
            <p className="font-['Inter',sans-serif] text-[14px] text-gray-600 mb-6">
              Your shopping bag is empty.
            </p>
            <button
              type="button"
              onClick={() => navigate("/collections/mens")}
              className="bg-black text-white font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase px-8 py-3 hover:bg-gray-800 transition-colors"
            >
              BROWSE COLLECTIONS
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 w-full min-w-0">
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 pb-6 border-b border-gray-200"
              >
                <div className={cartThumbFrame}>
                  <img src={item.image} alt={item.name} className={imageFill} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-['Playfair_Display',serif] text-[18px] mb-2">
                    {item.name}
                  </h3>
                  <p className="font-['Inter',sans-serif] text-[11px] text-gray-600 uppercase mb-1">
                    COLOR: {item.color}
                  </p>
                  <p className="font-['Inter',sans-serif] text-[11px] text-gray-600 uppercase mb-4">
                    SIZE: {item.size}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-gray-100"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 font-['Inter',sans-serif] text-[14px]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-gray-100"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase text-gray-600 hover:text-black"
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
                <div className="sm:text-right">
                  <p className="font-['Inter',sans-serif] text-[16px]">
                    RS {(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-[#f5f5f5] p-8 h-fit">
            <h2 className="font-['Playfair_Display',serif] text-[24px] mb-6">SUMMARY</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between font-['Inter',sans-serif] text-[14px]">
                <span className="text-gray-600">SUBTOTAL</span>
                <span>Rs {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-['Inter',sans-serif] text-[14px]">
                <span className="text-gray-600">SHIPPING</span>
                <span className="text-green-600">COMPLIMENTARY</span>
              </div>
              <div className="flex justify-between font-['Inter',sans-serif] text-[14px]">
                <span className="text-gray-600">TAXES</span>
                <span className="text-gray-600 text-[11px]">CALCULATED AT CHECKOUT</span>
              </div>
            </div>
            <div className="border-t border-gray-300 pt-4 mb-6">
              <div className="flex justify-between font-['Playfair_Display',serif] text-[18px]">
                <span>TOTAL</span>
                <span>Rs {total.toFixed(2)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate("/checkout")}
              className="w-full bg-black text-white font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase py-4 hover:bg-gray-800 transition-colors mb-4"
            >
              CHECKOUT
            </button>
            <p className="font-['Inter',sans-serif] text-[11px] text-center text-gray-600">
              Free standard shipping on all orders over $500. Carbon-neutral delivery available.
            </p>
            <div className="mt-6 pt-6 border-t border-gray-300">
              <p className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-3">
                HAVE A PROMO CODE?
              </p>
              <div className="flex">
                <input
                  type="text"
                  placeholder="ENTER CODE"
                  className="flex-1 border border-gray-300 px-3 py-2 font-['Inter',sans-serif] text-[11px]"
                />
                <button className="bg-black text-white px-4 py-2 font-['Inter',sans-serif] text-[11px] tracking-wider uppercase">
                  APPLY
                </button>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* Recommended Products */}
        <div className="mt-20">
          <h2 className="font-['Playfair_Display',serif] text-[24px] sm:text-[28px] md:text-[32px] mb-6 sm:mb-8">
            COMPLETE THE ARCHIVE
          </h2>
          <div className={productGrid}>
            {recommendedProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => addAndGoToCart(product)}
                className="cursor-pointer group text-left w-full max-w-full min-w-0"
              >
                <div className={`${imageAspectPortrait} mb-4`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className={imageFill}
                  />
                </div>
                <h3 className="font-['Playfair_Display',serif] text-[16px] mb-2">
                  {product.name}
                </h3>
                <p className="font-['Inter',sans-serif] text-[14px]">Rs {product.price}.00</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <SiteFooter className="mt-12 sm:mt-16 md:mt-20" />
    </>
  );
}
