import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Package, MapPin, CreditCard, User, Settings, LogOut } from "lucide-react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { imageFill, orderThumbFrame, pageContainer, pageTitle } from "../styles/layout";
import { useCart } from "../context/CartContext";
import type { OrderStatus, SavedOrder } from "../utils/products";

function formatPlacedDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function statusLabel(status: OrderStatus) {
  switch (status) {
    case "delivered":
      return "DELIVERED";
    case "in_transit":
      return "IN TRANSIT";
    default:
      return "CONFIRMED";
  }
}

function statusBadgeClass(status: OrderStatus) {
  switch (status) {
    case "delivered":
      return "bg-green-500";
    case "in_transit":
      return "bg-orange-500";
    default:
      return "bg-black";
  }
}

function OrderProgress({ status }: { status: OrderStatus }) {
  const shipped = status === "in_transit" || status === "delivered";
  const delivered = status === "delivered";

  return (
    <div className="mb-8 w-full min-w-0 overflow-x-hidden">
      <div className="mb-2 flex min-w-0 items-center justify-between gap-0.5 sm:gap-1">
        <div className="flex min-w-0 flex-col items-center">
          <div className="mb-1 h-3 w-3 shrink-0 rounded-full bg-black" />
          <span className="text-center font-['Inter',sans-serif] text-[9px] text-gray-600 sm:text-[10px]">
            Confirmed
          </span>
        </div>
        <div className={`mx-1 h-px min-w-0 flex-1 ${shipped ? "bg-black" : "bg-gray-300"}`} />
        <div className="flex min-w-0 flex-col items-center">
          <div
            className={`mb-1 h-3 w-3 shrink-0 rounded-full ${shipped ? "bg-black" : "bg-gray-300"}`}
          />
          <span
            className={`text-center font-['Inter',sans-serif] text-[9px] sm:text-[10px] ${shipped ? "text-gray-600" : "text-gray-400"}`}
          >
            Processed
          </span>
        </div>
        <div className={`mx-1 h-px min-w-0 flex-1 ${shipped ? "bg-black" : "bg-gray-300"}`} />
        <div className="flex min-w-0 flex-col items-center">
          <div
            className={`mb-1 h-3 w-3 shrink-0 rounded-full ${shipped ? "bg-black" : "bg-gray-300"}`}
          />
          <span
            className={`text-center font-['Inter',sans-serif] text-[9px] sm:text-[10px] ${shipped ? "text-gray-600" : "text-gray-400"}`}
          >
            Shipped
          </span>
        </div>
        <div className={`mx-1 h-px min-w-0 flex-1 ${delivered ? "bg-black" : "bg-gray-300"}`} />
        <div className="flex min-w-0 flex-col items-center">
          <div
            className={`mb-1 h-3 w-3 shrink-0 rounded-full ${delivered ? "bg-black" : "bg-gray-300"}`}
          />
          <span
            className={`text-center font-['Inter',sans-serif] text-[9px] sm:text-[10px] ${delivered ? "text-gray-600" : "text-gray-400"}`}
          >
            Delivered
          </span>
        </div>
      </div>
    </div>
  );
}

function OrderCard({ order }: { order: SavedOrder }) {
  const placedLabel =
    order.status === "delivered"
      ? `Delivered on ${formatPlacedDate(order.placedAt)}`
      : `Placed on ${formatPlacedDate(order.placedAt)}`;

  return (
    <div className="border border-gray-200 rounded p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <p className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase text-gray-600">
            Order {order.orderNumber}
          </p>
          <p className="font-['Inter',sans-serif] text-[12px] text-gray-600">{placedLabel}</p>
        </div>
        <div
          className={`${statusBadgeClass(order.status)} text-white px-4 py-1 rounded-full self-start sm:self-auto`}
        >
          <span className="font-['Inter',sans-serif] text-[10px] tracking-[1.2px] uppercase">
            {statusLabel(order.status)}
          </span>
        </div>
      </div>

      {order.status !== "delivered" && <OrderProgress status={order.status} />}

      <div className="space-y-4">
        {order.items.map((item) => (
          <div
            key={`${order.id}-${item.id}`}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6"
          >
            <div className="flex gap-4 flex-1 min-w-0">
              <div className={orderThumbFrame}>
                <img src={item.image} alt={item.name} className={imageFill} />
              </div>
              <div>
                <p className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase text-gray-600">
                  {item.category}
                </p>
                <h3 className="font-['Inter',sans-serif] text-[14px] mb-1">{item.name}</h3>
                <p className="font-['Inter',sans-serif] text-[12px] text-gray-600">
                  Size: {item.size} | {item.color}
                  {item.quantity > 1 ? ` · Qty: ${item.quantity}` : ""}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-['Inter',sans-serif] text-[18px]">
                Rs {(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-6 pt-4 border-t border-gray-200">
        <p className="font-['Playfair_Display',serif] text-[18px]">
          Total: Rs {order.total.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default function MyAccountPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orders } = useCart();
  const [activeTab, setActiveTab] = useState("orders");

  useEffect(() => {
    const tab = (location.state as { tab?: string } | null)?.tab;
    if (tab) {
      setActiveTab(tab);
    }
  }, [location.state]);

  return (
    <>
      <SiteHeader activeNav="my-account" />

      <div className={`${pageContainer} py-8 sm:py-10 md:py-12`}>
        <div className="mb-6 sm:mb-8">
          <h1 className={`${pageTitle} mb-2`}>My Account</h1>
          <p className="font-['Inter',sans-serif] text-[14px] text-gray-600">
            Welcome back, Adrian. Explore your archive and track your curated selections.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-6 lg:col-span-1">
            <div>
              <h3 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-4">
                Management
              </h3>
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                    activeTab === "orders"
                      ? "bg-black text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Package className="w-4 h-4" />
                  <span className="font-['Inter',sans-serif] text-[12px]">Orders</span>
                </button>
                <button
                  onClick={() => setActiveTab("addresses")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                    activeTab === "addresses"
                      ? "bg-black text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span className="font-['Inter',sans-serif] text-[12px]">Addresses</span>
                </button>
                <button
                  onClick={() => setActiveTab("payment")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                    activeTab === "payment"
                      ? "bg-black text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span className="font-['Inter',sans-serif] text-[12px]">Payment Methods</span>
                </button>
              </nav>
            </div>
            <div>
              <h3 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-4">
                Settings
              </h3>
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                    activeTab === "profile"
                      ? "bg-black text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span className="font-['Inter',sans-serif] text-[12px]">Profile</span>
                </button>
                <button
                  onClick={() => setActiveTab("preferences")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                    activeTab === "preferences"
                      ? "bg-black text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span className="font-['Inter',sans-serif] text-[12px]">Preferences</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded text-gray-700 hover:bg-gray-100 transition-colors">
                  <LogOut className="w-4 h-4" />
                  <span className="font-['Inter',sans-serif] text-[12px]">Logout</span>
                </button>
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3 min-w-0">
            {activeTab === "orders" && (
              <div>
                <h2 className="font-['Playfair_Display',serif] text-[24px] sm:text-[28px] md:text-[32px] mb-6 sm:mb-8">
                  Recent Orders
                </h2>

                {orders.length === 0 ? (
                  <div className="border border-gray-200 rounded p-12 text-center">
                    <p className="font-['Inter',sans-serif] text-[14px] text-gray-600 mb-6">
                      You have not placed any orders yet.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate("/collections/mens")}
                      className="bg-black text-white font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase px-8 py-3 hover:bg-gray-800 transition-colors"
                    >
                      START SHOPPING
                    </button>
                  </div>
                ) : (
                  <>
                    {orders.map((order) => (
                      <OrderCard key={order.id} order={order} />
                    ))}
                    <p className="font-['Inter',sans-serif] text-[11px] text-gray-500 text-center">
                      {orders.length} order{orders.length === 1 ? "" : "s"} in your archive
                    </p>
                  </>
                )}
              </div>
            )}

            {activeTab === "profile" && (
              <div>
                <h2 className="font-['Playfair_Display',serif] text-[32px] mb-8">Profile</h2>
                <p className="font-['Inter',sans-serif] text-[14px] text-gray-600">
                  Profile settings coming soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <SiteFooter className="mt-12 sm:mt-16 md:mt-20" />
    </>
  );
}
