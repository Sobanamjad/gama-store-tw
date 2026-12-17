import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/products';
import StandardHeader from '@/components/StandardHeader';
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
      <StandardHeader />
      <ProductDetail product={product} />
      <Footer />
    </>
  );
}
