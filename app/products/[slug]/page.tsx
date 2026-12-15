import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductDetail from './ProductDetail';

export const instant = false;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  return (
    <>
      <Header />
      <ProductDetail product={product} />
      <Footer />
    </>
  );
}
