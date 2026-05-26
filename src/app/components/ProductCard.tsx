import type { ProductListing } from "../utils/products";
import { imageAspectPortrait, imageFill } from "../styles/layout";

type ProductCardProps = {
  product: ProductListing;
  subtitle?: string;
  onSelect: (product: ProductListing) => void;
};

export default function ProductCard({ product, subtitle, onSelect }: ProductCardProps) {
  const detail = subtitle ?? product.color ?? product.size;

  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="cursor-pointer group text-left w-full max-w-full min-w-0"
    >
      <div className={`${imageAspectPortrait} mb-4`}>
        <img
          src={product.image}
          alt={product.name}
          className={imageFill}
        />
      </div>
      <h3 className="font-['Playfair_Display',serif] text-[14px] sm:text-[16px] mb-1 line-clamp-2">
        {product.name}
      </h3>
      {detail && (
        <p className="font-['Inter',sans-serif] text-[12px] text-gray-500 mb-2 uppercase">
          {detail}
        </p>
      )}
      <p className="font-['Inter',sans-serif] text-[14px]">Rs {product.price.toFixed(2)}</p>
    </button>
  );
}
