import { useNavigate } from "react-router";
import { footerGrid, pageContainer } from "../styles/layout";

export default function SiteFooter({ className = "" }: { className?: string }) {
  const navigate = useNavigate();

  return (
    <footer className={`w-full shrink-0 overflow-x-clip border-t border-gray-200 bg-[#f5f5f5] ${className}`}>
      <div className={`${pageContainer} py-10 sm:py-12`}>
        <div className={footerGrid}>
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="font-['Playfair_Display',serif] text-[14px] tracking-[2px] mb-4">
              LUMIERE
            </div>
            <p className="font-['Inter',sans-serif] text-[12px] text-gray-600 max-w-sm">
              A digital gallery and archive dedicated to the pursuit of minimalist luxury and
              sustainable craftsmanship.
            </p>
          </div>
          <div>
            <h3 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-4">
              EXPLORE
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => navigate("/collections/mens")}
                  className="font-['Inter',sans-serif] text-[12px] text-gray-600 hover:text-black"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="font-['Inter',sans-serif] text-[12px] text-gray-600 hover:text-black"
                >
                  Essays
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="font-['Inter',sans-serif] text-[12px] text-gray-600 hover:text-black"
                >
                  Boutiques
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-4">
              SUPPORT
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  className="font-['Inter',sans-serif] text-[12px] text-gray-600 hover:text-black"
                >
                  Sustainability
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="font-['Inter',sans-serif] text-[12px] text-gray-600 hover:text-black"
                >
                  Shipping & Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate("/contact")}
                  className="font-['Inter',sans-serif] text-[12px] text-gray-600 hover:text-black"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-4">
              NEWSLETTER
            </h3>
            <form className="flex max-w-md">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="flex-1 min-w-0 border border-gray-300 px-3 py-2 font-['Inter',sans-serif] text-[11px]"
              />
              <button type="submit" className="bg-black text-white px-4 py-2 shrink-0">
                →
              </button>
            </form>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-8 border-t border-gray-300">
          <p className="font-['Inter',sans-serif] text-[11px] text-gray-600 text-center sm:text-left">
            © 2024 LUMIERE ARCHIVE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-6">
            <button
              type="button"
              className="font-['Inter',sans-serif] text-[11px] text-gray-600 hover:text-black"
            >
              PRIVACY POLICY
            </button>
            <button
              type="button"
              className="font-['Inter',sans-serif] text-[11px] text-gray-600 hover:text-black"
            >
              TERMS OF SERVICE
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
