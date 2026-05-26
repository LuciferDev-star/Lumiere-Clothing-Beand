import { useNavigate } from "react-router";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import ProductCard from "../components/ProductCard";
import { useAddToCart } from "../hooks/useAddToCart";
import type { ProductListing } from "../utils/products";
import {
  contentNarrow,
  heroBannerSection,
  heroMinHeight,
  homeHeroImage,
  imageAspectWide,
  imageFill,
  pageContainer,
  productGrid,
  sectionY,
  splitLayout,
} from "../styles/layout";
import heroImage from "../../imports/LumiereHome/3efe708b5dd522f0459340476e6ffedc456305e1.png";
import product1 from "../../imports/LumiereHome/c68f2bd5b6ac875914d1fada242686e6c89e6219.png";
import product2 from "../../imports/LumiereHome/4be20d429ab706f7b9d503b75797cedaa3e5a44d.png";
import product3 from "../../imports/LumiereHome/664442a241df03c08f370edff76cf3e0bdbcdbaf.png";
import product4 from "../../imports/LumiereHome/6fea97b4041ff6b2ad12d85934137ef4e35c5df2.png";
import product5 from "../../imports/LumiereHome/4734f50b6e4c53bac12ac5bbf139a4f6a42a7121.png";

export default function HomePage() {
  const navigate = useNavigate();
  const { addAndGoToCart } = useAddToCart();
  const products: ProductListing[] = [
    {
      id: "1",
      name: "Classic Linen Shirt",
      price: 586,
      color: "Belgian Flax",
      size: "M",
      image: product1,
      category: "Essentials",
    },
    {
      id: "2",
      name: "Flowing Satin Maxi Dress",
      price: 246,
      color: "Belgian Flax",
      size: "M",
      image: product2,
      category: "Essentials",
    },
    {
      id: "3",
      name: "Ribbed Knit Scarf",
      price: 324,
      color: "Belgian Flax",
      size: "M",
      image: product3,
      category: "Essentials",
    },
    {
      id: "4",
      name: "Charcoal Dress Trousers",
      price: 236,
      color: "Belgian Flax",
      size: "M",
      image: product4,
      category: "Essentials",
    },
  ];

  return (
    <>
      <SiteHeader activeNav="home" />

      <section className={`${heroBannerSection} ${heroMinHeight} relative flex items-center justify-center`}>
        <img src={heroImage} alt="The Autumn Edit" className={homeHeroImage} />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 from-0% via-transparent via-40% to-transparent"
          aria-hidden
        />
        <div className="relative z-10 flex w-full flex-col items-center justify-center px-4 py-12 text-center text-white sm:px-6">
          <h1 className="font-['Playfair_Display',serif] text-[36px] font-semibold leading-tight tracking-[-0.02em] sm:text-[48px] lg:text-[64px] lg:leading-[1.1] mb-4 sm:mb-6">
            The Autumn Edit
          </h1>
          <p className="font-['Inter',sans-serif] text-[14px] leading-relaxed opacity-90 sm:text-[16px] lg:text-[18px] lg:leading-[1.6] max-w-xl mb-8 sm:mb-10">
            A curated study in form, texture, and the art of deliberate dressing for the
            shifting season.
          </p>
          <button
            type="button"
            onClick={() => navigate("/collections/mens")}
            className="bg-white px-8 py-4 font-['Inter',sans-serif] text-[11px] font-semibold tracking-[1.2px] text-black uppercase transition-colors hover:bg-gray-100"
          >
            EXPLORE COLLECTION
          </button>
        </div>
      </section>

      <section className={`${pageContainer} py-10 sm:py-12 md:py-16`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
          <h2 className="font-['Playfair_Display',serif] text-[24px] sm:text-[28px] md:text-[32px]">
            Gallery
          </h2>
          <button
            type="button"
            onClick={() => navigate("/collections/mens")}
            className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase underline self-start sm:self-auto"
          >
            VIEW ALL OBJECTS
          </button>
        </div>

        <div className={productGrid}>
          {[...products, ...products].map((product, index) => (
            <ProductCard
              key={`${product.id}-${index}`}
              product={product}
              onSelect={addAndGoToCart}
            />
          ))}
        </div>
      </section>

      <section className={`bg-[#f5f5f5] ${sectionY}`}>
        <div className={pageContainer}>
          <div className={splitLayout}>
            <div className={`order-2 lg:order-1 ${imageAspectWide}`}>
              <img src={product5} alt="Tailored Fashion" className={imageFill} />
            </div>
            <div className="text-center order-1 lg:order-2">
              <h2 className="font-['Playfair_Display',serif] text-[32px] sm:text-[40px] lg:text-[48px] mb-4 sm:mb-6">
                The Tailored
                <br />
                Minimalist
              </h2>
              <button
                type="button"
                onClick={() => navigate("/collections/womens")}
                className="bg-black text-white font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase px-6 sm:px-8 py-3 hover:bg-gray-800 transition-colors"
              >
                EXPLORE CATEGORY
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className={`bg-white ${sectionY}`}>
        <div className={`${contentNarrow} px-4 sm:px-6 text-center`}>
          <h2 className="font-['Playfair_Display',serif] text-[24px] sm:text-[28px] md:text-[32px] mb-4">
            Join the Collective
          </h2>
          <p className="font-['Inter',sans-serif] text-[13px] sm:text-[14px] text-gray-600 mb-6 sm:mb-8">
            Receive exclusive content, first looks, styling insights and limited edition pieces.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 border border-gray-300 px-4 py-3 font-['Inter',sans-serif] text-[14px]"
            />
            <button
              type="submit"
              className="bg-black text-white font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase px-8 py-3 hover:bg-gray-800 transition-colors shrink-0"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
