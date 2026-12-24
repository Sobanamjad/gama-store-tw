import { getFeaturedProducts } from '@/lib/products';
import ProductCard from './ProductCard';
import Link from 'next/link';

export default async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  return (
    <section className="py-12 px-4 max-w-[1200px] mx-auto">
      {/* Headings — same as original */}
      <div className="text-center mb-8">
        <p className="text-gray-400 text-sm tracking-widest mb-1">精選系列</p>
        <h2 className="text-2xl font-normal text-gray-800">所有產品</h2>
      </div>

      {/* 4-column product grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.length > 0 ? (
          products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))
        ) : (
          <p className="col-span-4 text-center text-gray-400 py-12">產品即將上架，敬請期待。</p>
        )}
      </div>

      {/* Load more button */}
      <div className="text-center mt-10">
        <Link
          href="/"
          className="inline-block border border-gray-400 text-gray-700 text-sm font-semibold tracking-widest uppercase px-8 py-3 hover:bg-[#086abd] hover:border-[#086abd] hover:text-white transition-colors duration-200"
        >
          了解更多
        </Link>
      </div>
    </section>
  );
}
