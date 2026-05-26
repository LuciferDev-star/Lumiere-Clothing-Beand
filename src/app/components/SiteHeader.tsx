import { useState } from "react";
import { useNavigate } from "react-router";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { pageContainer } from "../styles/layout";

export type NavKey =
  | "home"
  | "collections"
  | "my-account"
  | "about"
  | "contact";

type SiteHeaderProps = {
  activeNav?: NavKey;
};

const navItems: { key: NavKey; label: string; path: string }[] = [
  { key: "home", label: "HOME", path: "/" },
  { key: "collections", label: "COLLECTIONS", path: "/collections/mens" },
  { key: "my-account", label: "MY ACCOUNT", path: "/my-account" },
  { key: "about", label: "ABOUT US", path: "/about" },
  { key: "contact", label: "CONTACT US", path: "/contact" },
];

const navButtonClass = (active: boolean) =>
  `font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase pb-1 whitespace-normal ${
    active
      ? "border-b border-black"
      : "hover:border-b hover:border-black"
  }`;

export default function SiteHeader({ activeNav }: SiteHeaderProps) {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (path: string) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full shrink-0 overflow-x-clip border-b border-[#e5e5e5] bg-white">
      <div className={`${pageContainer} py-3 sm:py-4`}>
        <div className="flex w-full min-w-0 items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => goTo("/")}
            className="shrink-0 font-['Playfair_Display',serif] text-[12px] tracking-[2px] sm:text-[14px]"
          >
            LUMIERE
          </button>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-4 lg:flex xl:gap-8">
            {navItems.map(({ key, label, path }) => (
              <button
                key={key}
                type="button"
                onClick={() => goTo(path)}
                className={navButtonClass(activeNav === key)}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Search"
              className="hidden text-black hover:opacity-70 sm:block"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Wishlist"
              className="hidden text-black hover:opacity-70 sm:block"
            >
              <Heart className="h-[18px] w-[20px]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Shopping bag"
              onClick={() => goTo("/cart")}
              className="relative text-black hover:opacity-70"
            >
              <ShoppingBag className="h-[20px] w-[18px]" strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-0.5 text-[10px] text-white">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="p-1 text-black hover:opacity-70 lg:hidden"
            >
              {menuOpen ? (
                <X className="h-6 w-6" strokeWidth={1.5} />
              ) : (
                <Menu className="h-6 w-6" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="flex flex-col gap-4 overflow-x-clip border-t border-[#e5e5e5] bg-white px-4 py-4 sm:px-6 lg:hidden"
          aria-label="Mobile navigation"
        >
          {navItems.map(({ key, label, path }) => (
            <button
              key={key}
              type="button"
              onClick={() => goTo(path)}
              className={`text-left ${navButtonClass(activeNav === key)}`}
            >
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
