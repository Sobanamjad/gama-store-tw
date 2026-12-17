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
            width={400}
            height={400}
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
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </a>
          {/* Compare */}
          <a
            href="#"
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-[#086abd] hover:text-white transition-colors duration-200 shadow"
            title="Compare"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </a>
          {/* Quick view */}
          <a
            href="#"
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-[#086abd] hover:text-white transition-colors duration-200 shadow"
            title="Quick View"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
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

        {/* Button - using WooCommerce button style */}
        <div className="mt-auto pt-3 button-cart_button_four">
          <a
            href={`/products/${product.slug}`}
            className="button add_to_cart_button product_type_variable"
            style={{
              display: 'block',
              width: '100%',
              backgroundColor: '#333333',
              color: '#ffffff',
              padding: '10px 15px',
              fontSize: '12px',
              fontWeight: '600',
              textAlign: 'center',
              textDecoration: 'none',
              borderRadius: '0'
            }}
          >
            {buttonText}
          </a>
        </div>
      </div>
    </div>
  );
}
