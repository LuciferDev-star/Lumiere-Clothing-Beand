import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { heroDisplay, imageFill, orderThumbFrame, pageContainer } from "../styles/layout";
import { useCart } from "../context/CartContext";
import type { SavedOrder } from "../utils/products";

export default function OrderConfirmedPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orders, lastOrder, clearCart } = useCart();
  const order =
    (location.state as SavedOrder | null) ?? lastOrder ?? orders[0] ?? null;

  useEffect(() => {
    clearCart();
  }, []);

  useEffect(() => {
    if (!order) {
      navigate("/cart", { replace: true });
    }
  }, [order, navigate]);

  if (!order) {
    return null;
  }

  const deliveryEnd = new Date();
  deliveryEnd.setDate(deliveryEnd.getDate() + 8);
  const deliveryStart = new Date();
  deliveryStart.setDate(deliveryStart.getDate() + 4);
  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-US", { month: "long", day: "numeric" }).toUpperCase();
  const estimatedDelivery = `${formatDate(deliveryStart)} — ${formatDate(deliveryEnd)}`;

  return (
    <>
      <SiteHeader />

      <div className={`${pageContainer} py-8 sm:py-10 md:py-12`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 w-full min-w-0">
          <div>
            <p className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase text-gray-600 mb-4">
              CONFIRMATION
            </p>
            <h1 className={`${heroDisplay} mb-4 sm:mb-6`}>Thank you for your order.</h1>
            <div className="space-y-6 mb-12">
              <div>
                <p className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase text-gray-600 mb-2">
                  ORDER NUMBER
                </p>
                <p className="font-['Inter',sans-serif] text-[18px]">{order.orderNumber}</p>
              </div>
              <div>
                <p className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase text-gray-600 mb-2">
                  ESTIMATED DELIVERY
                </p>
                <p className="font-['Inter',sans-serif] text-[18px]">{estimatedDelivery}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => navigate("/my-account", { state: { tab: "orders" } })}
                className="bg-black text-white font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase px-8 py-4 hover:bg-gray-800 transition-colors"
              >
                TRACK ORDER
              </button>
              <button
                onClick={() => navigate("/")}
                className="border border-black font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase px-8 py-4 hover:bg-gray-100 transition-colors"
              >
                RETURN HOME
              </button>
            </div>

            {/* Decorative Image */}
            {/* <div className="mt-8 sm:mt-12 bg-gradient-to-r from-gray-200 to-gray-100 aspect-[16/9] max-h-64 rounded flex items-center justify-center w-full overflow-hidden">
              <svg className="w-32 h-32 sm:w-48 sm:h-48 max-w-full opacity-20" viewBox="0 0 400 400" fill="none">
                <path
                  d="M200 50L350 350H50L200 50Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
                <circle cx="200" cy="200" r="80" stroke="currentColor" strokeWidth="2" />
                <line x1="120" y1="280" x2="280" y2="280" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div> */}
          </div>

          {/* Order Summary */}
          <div className="bg-[#f5f5f5] p-8">
            <h2 className="font-['Playfair_Display',serif] text-[24px] mb-6">ORDER SUMMARY</h2>
            <div className="space-y-6 mb-8">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 min-w-0">
                  <div className={orderThumbFrame}>
                    <img src={item.image} alt={item.name} className={imageFill} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-['Inter',sans-serif] text-[12px] uppercase mb-1">
                      {item.name}
                    </h3>
                    <p className="font-['Inter',sans-serif] text-[11px] text-gray-600 mb-2">
                      Color: {item.color} · Size: {item.size}
                      {item.quantity > 1 ? ` · Qty: ${item.quantity}` : ""}
                    </p>
                    <p className="font-['Inter',sans-serif] text-[14px]">
                      Rs {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-300 pt-6 space-y-4">
              <div className="flex justify-between font-['Inter',sans-serif] text-[14px]">
                <span className="text-gray-600">SUBTOTAL</span>
                <span>Rs {order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-['Inter',sans-serif] text-[14px]">
                <span className="text-gray-600">TAXES</span>
                <span>Rs {order.taxes.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-['Inter',sans-serif] text-[14px]">
                <span className="text-gray-600">SHIPPING (COMPLIMENTARY)</span>
                <span>Rs 0.00</span>
              </div>
            </div>

            <div className="border-t border-gray-300 pt-4 mt-4">
              <div className="flex justify-between font-['Playfair_Display',serif] text-[18px]">
                <span>TOTAL</span>
                <span>Rs {order.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-gray-300 pt-6 mt-6">
              <h3 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-4">
                SHIPPING ADDRESS
              </h3>
              <div className="font-['Inter',sans-serif] text-[12px] text-gray-700 space-y-1">
                <p className="font-medium">Julian Anders</p>
                <p>1248 Avenue of the Americas</p>
                <p>Suite 402</p>
                <p>New York, NY 10020</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter className="mt-12 sm:mt-16 md:mt-20" />
    </>
  );
}
