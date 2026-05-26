import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import { CreditCard } from "lucide-react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { imageFill, orderThumbFrame, pageContainer } from "../styles/layout";
import { createOrderNumber } from "../utils/products";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, placeOrder } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"credit" | "apple">("credit");
  const isCompletingPurchase = useRef(false);

  useEffect(() => {
    if (items.length === 0 && !isCompletingPurchase.current) {
      navigate("/cart", { replace: true });
    }
  }, [items.length, navigate]);

  const shipping = 0;
  const taxes = Math.round(subtotal * 0.2 * 100) / 100;
  const total = subtotal + shipping + taxes;

  const handleCompletePurchase = () => {
    if (items.length === 0) return;

    const order = {
      id: `order-${Date.now()}`,
      orderNumber: createOrderNumber(),
      items: items.map((item) => ({ ...item })),
      subtotal,
      taxes,
      total,
      placedAt: new Date().toISOString(),
      status: "in_transit" as const,
    };

    isCompletingPurchase.current = true;
    placeOrder(order);
    navigate("/order-confirmed", { state: order });
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <>
      <SiteHeader />

      <div className={`${pageContainer} py-8 sm:py-10 md:py-12`}>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 lg:gap-12 w-full min-w-0">
          <div className="xl:col-span-2">
            {/* Shipping Address */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center font-['Inter',sans-serif] text-[12px]">
                  1
                </div>
                <h2 className="font-['Inter',sans-serif] text-[14px] tracking-[1.6px] uppercase">
                  SHIPPING ADDRESS
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                    FIRST NAME
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Julian"
                    className="w-full border border-gray-300 px-4 py-3 font-['Inter',sans-serif] text-[14px]"
                  />
                </div>
                <div>
                  <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                    LAST NAME
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Voss"
                    className="w-full border border-gray-300 px-4 py-3 font-['Inter',sans-serif] text-[14px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                    STREET ADDRESS
                  </label>
                  <input
                    type="text"
                    placeholder="124 Rue du Faubourg Saint-Honoré"
                    className="w-full border border-gray-300 px-4 py-3 font-['Inter',sans-serif] text-[14px]"
                  />
                </div>
                <div>
                  <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                    CITY
                  </label>
                  <input
                    type="text"
                    placeholder="Paris"
                    className="w-full border border-gray-300 px-4 py-3 font-['Inter',sans-serif] text-[14px]"
                  />
                </div>
                <div>
                  <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                    POSTAL CODE
                  </label>
                  <input
                    type="text"
                    placeholder="75008"
                    className="w-full border border-gray-300 px-4 py-3 font-['Inter',sans-serif] text-[14px]"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center font-['Inter',sans-serif] text-[12px]">
                  2
                </div>
                <h2 className="font-['Inter',sans-serif] text-[14px] tracking-[1.6px] uppercase">
                  SHIPPING METHOD
                </h2>
              </div>
              <div className="space-y-3">
                <label className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border-2 border-black cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" defaultChecked className="w-4 h-4" />
                    <div>
                      <p className="font-['Inter',sans-serif] text-[14px]">
                        STANDARD DELIVERY
                      </p>
                      <p className="font-['Inter',sans-serif] text-[11px] text-gray-600">
                        3-5 Business Days
                      </p>
                    </div>
                  </div>
                  <span className="font-['Inter',sans-serif] text-[14px]">FREE</span>
                </label>
                <label className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border border-gray-300 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" className="w-4 h-4" />
                    <div>
                      <p className="font-['Inter',sans-serif] text-[14px]">EXPRESS DELIVERY</p>
                      <p className="font-['Inter',sans-serif] text-[11px] text-gray-600">
                        Next Day Delivery
                      </p>
                    </div>
                  </div>
                  <span className="font-['Inter',sans-serif] text-[14px]">RS 45.00</span>
                </label>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center font-['Inter',sans-serif] text-[12px]">
                  3
                </div>
                <h2 className="font-['Inter',sans-serif] text-[14px] tracking-[1.6px] uppercase">
                  PAYMENT METHOD
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
                <button
                  onClick={() => setPaymentMethod("credit")}
                  className={`flex-1 py-3 border ${
                    paymentMethod === "credit"
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-gray-300"
                  } font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase`}
                >
                  CREDIT CARD
                </button>
                <button
                  onClick={() => setPaymentMethod("apple")}
                  className={`flex-1 py-3 border ${
                    paymentMethod === "apple"
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-gray-300"
                  } font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase`}
                >
                  APPLE PAY
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                    CARD NUMBER
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      className="w-full border border-gray-300 px-4 py-3 font-['Inter',sans-serif] text-[14px] pr-12"
                    />
                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                      EXPIRY DATE
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full border border-gray-300 px-4 py-3 font-['Inter',sans-serif] text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                      CVC
                    </label>
                    <input
                      type="text"
                      placeholder="***"
                      className="w-full border border-gray-300 px-4 py-3 font-['Inter',sans-serif] text-[14px]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Complete Purchase */}
            <button
              type="button"
              onClick={handleCompletePurchase}
              className="w-full bg-black text-white font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase py-4 hover:bg-gray-800 transition-colors mb-4"
            >
              COMPLETE PURCHASE
            </button>
            <p className="font-['Inter',sans-serif] text-[11px] text-center text-gray-600">
              By clicking complete purchase, you agree to our terms of service.
            </p>
          </div>

          {/* Order Summary */}
          <div className="bg-[#f5f5f5] p-8 h-fit">
            <h2 className="font-['Playfair_Display',serif] text-[24px] mb-6">ORDER SUMMARY</h2>
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className={orderThumbFrame}>
                    <img src={item.image} alt={item.name} className={imageFill} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-['Inter',sans-serif] text-[12px] uppercase mb-1">
                      {item.name}
                    </h3>
                    <p className="font-['Inter',sans-serif] text-[11px] text-gray-600">
                      Size: {item.size}
                    </p>
                    <p className="font-['Inter',sans-serif] text-[14px] mt-2">
                      Rs {item.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-300 pt-6 space-y-4">
              <div className="flex justify-between font-['Inter',sans-serif] text-[14px]">
                <span className="text-gray-600">SUBTOTAL</span>
                <span>Rs {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-['Inter',sans-serif] text-[14px]">
                <span className="text-gray-600">SHIPPING</span>
                <span className="text-gray-600 text-[11px]">CALCULATED IN NEXT STEP</span>
              </div>
              <div className="flex justify-between font-['Inter',sans-serif] text-[14px]">
                <span className="text-gray-600">TAXES</span>
                <span>RS {taxes.toFixed(2)}</span>
              </div>
            </div>
            <div className="border-t border-gray-300 pt-4 mt-4">
              <div className="flex justify-between font-['Playfair_Display',serif] text-[18px]">
                <span>TOTAL</span>
                <span>Rs {total.toFixed(2)}</span>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2 text-gray-600">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <p className="font-['Inter',sans-serif] text-[11px]">SECURE ENCRYPTED CHECKOUT</p>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter className="mt-12 sm:mt-16 md:mt-20" />
    </>
  );
}
