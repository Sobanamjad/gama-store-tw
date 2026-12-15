import Image from 'next/image';
import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

const fmt = (n: number) => 'NT$' + n.toLocaleString('en-US');

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const hasSale = Boolean(product.salePrice && product.salePrice < product.price);
  const isOutOfStock = product.status === 'out-of-stock';
  const isVariable = product.priceMax != null;

  const buttonText = isOutOfStock
    ? 'Read more'
    : isVariable
      ? 'Select options'
      : 'Add to cart';

  return (
    <div className="group relative bg-white flex flex-col">
      {/* Image area */}
      <div className="relative overflow-hidden">
        <a href={`/products/${product.slug}`} className="block">
          {hasSale && (
            <span className="absolute top-2 right-2 z-10 bg-[#EB5A3E] text-white text-xs font-semibold px-2 py-1">
              Sale!
            </span>
          )}
          <Image
            src={product.image}
            alt={product.name}
            width={250}
            height={188}
            priority={priority}
            className="w-full h-auto object-cover"
          />
        </a>

        {/* Hover overlay icons */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {/* Wishlist */}
          <a
            href="#"
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-[#086abd] hover:text-white transition-colors duration-200 shadow"
            title="Add to wishlist"
          >
            <i className="fa fa-heart-o text-sm"></i>
          </a>
          {/* Compare */}
          <a
            href="#"
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-[#086abd] hover:text-white transition-colors duration-200 shadow"
            title="Compare"
          >
            <i className="fas fa-sync text-sm"></i>
          </a>
          {/* Quick view */}
          <a
            href="#"
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-[#086abd] hover:text-white transition-colors duration-200 shadow"
            title="Quick View"
          >
            <i className="fas fa-search text-sm"></i>
          </a>
        </div>
      </div>

      {/* Content area */}
      <div className="pt-5 px-0 pb-0 text-center flex flex-col flex-1">
        <a href={`/products/${product.slug}`} className="block flex-1">
          <h2 className="text-[13px] leading-snug text-gray-900 mb-2 min-h-[36px] hover:text-[#086abd] transition-colors">
            {product.name}
          </h2>

          {/* Price */}
          <div className="mb-3">
            {isVariable ? (
              <span className="text-sm text-gray-700">
                <span className="text-[#EB5A3E] font-semibold">{fmt(product.price)}</span>
                {' – '}
                <span className="text-[#EB5A3E] font-semibold">{fmt(product.priceMax!)}</span>
              </span>
            ) : hasSale ? (
              <span className="text-sm">
                <del className="text-gray-400 mr-1">{fmt(product.price)}</del>
                <span className="text-gray-900 font-semibold">{fmt(product.salePrice!)}</span>
              </span>
            ) : (
              <span className="text-sm text-gray-700 font-semibold">{fmt(product.price)}</span>
            )}
          </div>
        </a>

        {/* Button */}
        <div className="mt-auto">
          <a
            href={`/products/${product.slug}`}
            className="inline-block w-full bg-[#333333] text-white text-[11px] font-semibold tracking-wide uppercase py-1.5 px-3 hover:bg-[#086abd] transition-colors duration-200 rounded-sm"
          >
            {buttonText}
          </a>
        </div>
      </div>
    </div>
  );
}
