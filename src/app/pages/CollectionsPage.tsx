import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import ProductCard from "../components/ProductCard";
import { pageContainer, pageTitle, productGridCollections } from "../styles/layout";
import { useAddToCart } from "../hooks/useAddToCart";
import type { ProductListing } from "../utils/products";
import {
  mensProduct1,
  mensProduct2,
  mensProduct3,
  mensProduct4,
  mensProduct5,
  mensProduct6,
} from "../assets/mensCollectionImages";
import {
  womensProduct1,
  womensProduct2,
  womensProduct3,
  womensProduct4,
  womensProduct5,
  womensProduct6,
} from "../assets/womensCollectionImages";

export default function CollectionsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addAndGoToCart } = useAddToCart();
  // "womens" contains the substring "mens" — match the path segment explicitly
  const isWomens = location.pathname.includes("/womens");
  const isMens = !isWomens;

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50]);

  const mensProducts: ProductListing[] = [
    { id: "m1", name: "Grey Metallic T-shirt", color: "IVORY", price: 320, image: mensProduct1, category: "Men's" },
    { id: "m2", name: "Sculpted Wool Jacket", color: "DEEP CHARCOAL", price: 495, image: mensProduct2, category: "Men's" },
    { id: "m3", name: "Oversized Poplin Shirt", color: "PURE WHITE", price: 185, image: mensProduct3, category: "Men's" },
    { id: "m4", name: "Sculpted Wool Blazer", color: "DEEP CHARCOAL", price: 495, image: mensProduct4, category: "Men's" },
    { id: "m5", name: "Silk Satin Midi Skirt", color: "IVORY", price: 320, image: mensProduct5, category: "Men's" },
    { id: "m6", name: "Oversized Poplin Shirt", color: "PURE WHITE", price: 185, image: mensProduct6, category: "Men's" },
  ];

  const womensProducts: ProductListing[] = [
    { id: "w1", name: "Satin Elegance Top", color: "SOFT IVORY", price: 420, image: womensProduct1, category: "Women's" },
    { id: "w2", name: "Luxe Knit Sweater", color: "ROSE TAUPE", price: 560, image: womensProduct2, category: "Women's" },
    { id: "w3", name: "Oversized Linen Shirt", color: "PURE WHITE", price: 390, image: womensProduct3, category: "Women's" },
    { id: "w4", name: "Velvet Grace Blazer", color: "DEEP MAROON", price: 890, image: womensProduct4, category: "Women's" },
    { id: "w5", name: "Silk Flow Midi Dress", color: "MIDNIGHT BLACK", price: 1250, image: womensProduct5, category: "Women's" },
    { id: "w6", name: "Elegant Wrap Dress", color: "EMERALD GREEN", price: 1190, image: womensProduct6, category: "Women's" },
  ];

  const products = isMens ? mensProducts : womensProducts;
  const title = isMens ? "MEN'S ESSENTIALS" : "WOMEN'S ESSENTIALS";

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const switchCollection = (target: "mens" | "womens") => {
    setSelectedSize(null);
    setSelectedColors([]);
    setPriceRange([0, 50]);
    navigate(`/collections/${target}`);
  };

  useEffect(() => {
    setSelectedSize(null);
    setSelectedColors([]);
    setPriceRange([0, 50]);
  }, [location.pathname]);

  return (
    <>
      <SiteHeader activeNav="collections" />

      <div className={`${pageContainer} py-8 sm:py-10 md:py-12`}>
        <div className="mb-6 sm:mb-8">
          <h1 className={`${pageTitle} mb-3 sm:mb-4`}>{title}</h1>
          <p className="font-['Inter',sans-serif] text-[14px] text-gray-600 max-w-[600px]">
            A curated selection of foundational pieces designed for the modern wardrobe. Each
            garment is crafted with meticulous attention to silhouette, fabric longevity, and
            timeless versatility.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 w-full min-w-0">
          <div className="w-full lg:w-[250px] lg:flex-shrink-0">
            {/* Collection Toggle */}
            <div className="mb-8">
              <div className="flex gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => switchCollection("mens")}
                  className={`flex-1 py-2 border ${
                    isMens
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-gray-300 hover:border-black"
                  } font-['Inter',sans-serif] text-[11px] tracking-wider uppercase transition-colors`}
                >
                  MEN'S
                </button>
                <button
                  type="button"
                  onClick={() => switchCollection("womens")}
                  className={`flex-1 py-2 border ${
                    isWomens
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-gray-300 hover:border-black"
                  } font-['Inter',sans-serif] text-[11px] tracking-wider uppercase transition-colors`}
                >
                  WOMEN'S
                </button>
              </div>
            </div>

            {/* Size Filter */}
            <div className="mb-8">
              <h3 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-4">
                SIZE
              </h3>
              <div className="flex flex-wrap gap-2">
                {["XS", "S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                    className={`px-4 py-2 border ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "bg-white text-black border-gray-300"
                    } font-['Inter',sans-serif] text-[11px]`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div className="mb-8">
              <h3 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-4">
                COLOR
              </h3>
              <div className="flex gap-3">
                {[
                  { name: "black", color: "#000000" },
                  { name: "white", color: "#FFFFFF" },
                  { name: "beige", color: "#E5D5C3" },
                  { name: "olive", color: "#6B7249" },
                ].map((colorOption) => (
                  <button
                    key={colorOption.name}
                    onClick={() => toggleColor(colorOption.name)}
                    className={`w-8 h-8 rounded-full border-2 ${
                      selectedColors.includes(colorOption.name)
                        ? "border-black"
                        : "border-gray-300"
                    }`}
                    style={{ backgroundColor: colorOption.color }}
                  />
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-8">
              <h3 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-4">
                PRICE RANGE
              </h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1">
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="w-full"
                  />
                </div>
              </div>
              <div className="flex justify-between font-['Inter',sans-serif] text-[12px] text-gray-600">
                <span>Rs {priceRange[0]}</span>
                <span>Rs {priceRange[1]}</span>
              </div>
            </div>

            {/* Clear Filters */}
            <button
              onClick={() => {
                setSelectedSize(null);
                setSelectedColors([]);
                setPriceRange([0, 50]);
              }}
              className="w-full py-3 border border-black font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase hover:bg-black hover:text-white transition-colors"
            >
              CLEAR ALL FILTERS
            </button>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <p className="font-['Inter',sans-serif] text-[14px]">
                <span className="font-medium">{products.length}</span> PRODUCTS
              </p>
              <div className="flex items-center gap-2">
                <span className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase">
                  SORT BY:
                </span>
                <select className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase border-none outline-none">
                  <option>NEWEST</option>
                  <option>PRICE: LOW TO HIGH</option>
                  <option>PRICE: HIGH TO LOW</option>
                </select>
              </div>
            </div>

            <div className={productGridCollections}>
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={addAndGoToCart}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-10 sm:mt-12">
              <button className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase">
                ← PREVIOUS
              </button>
              <div className="flex gap-2">
                {[1, 2, 3, "...", 12].map((page, index) => (
                  <button
                    key={index}
                    className={`w-8 h-8 flex items-center justify-center font-['Inter',sans-serif] text-[11px] ${
                      page === 1 ? "bg-black text-white" : "text-black"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase">
                NEXT →
              </button>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter className="mt-12 sm:mt-16 md:mt-20" />
    </>
  );
}
