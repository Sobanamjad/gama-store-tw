import { cacheTag } from 'next/cache';
import { Product } from './types';

function mapProduct(row: {
  id: string; name: string; slug: string; image: string;
  price: number; salePrice: number | null; priceMax: number | null;
  status: string; category: string; galleryImages: string[];
  descriptionHtml: string; featured: boolean;
}): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    image: row.image,
    price: row.price,
    ...(row.salePrice != null ? { salePrice: row.salePrice } : {}),
    ...(row.priceMax != null ? { priceMax: row.priceMax } : {}),
    status: row.status === 'out-of-stock' ? 'out-of-stock' : 'in-stock',
    category: row.category,
    galleryImages: row.galleryImages,
    descriptionHtml: row.descriptionHtml,
    featured: row.featured,
  };
}

/** All products — for admin */
export async function getProducts(): Promise<Product[]> {
  'use cache';
  cacheTag('products');
  try {
    const { prisma } = await import('./prisma');
    const rows = await prisma.product.findMany({ orderBy: { createdAt: 'asc' } });
    return rows.map(mapProduct);
  } catch { return []; }
}

/** Only featured products — for homepage */
export async function getFeaturedProducts(): Promise<Product[]> {
  'use cache';
  cacheTag('products');
  try {
    const { prisma } = await import('./prisma');
    const rows = await prisma.product.findMany({
      where: { featured: true },
      orderBy: { createdAt: 'asc' },
    });
    return rows.map(mapProduct);
  } catch { return []; }
}

/** Single product by slug */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const { prisma } = await import('./prisma');
    const row = await prisma.product.findUnique({ where: { slug } });
    if (!row) return null;
    return mapProduct(row);
  } catch { return null; }
}

/** Single product by id */
export async function getProductById(id: string): Promise<Product | null> {
  'use cache';
  cacheTag('products');
  try {
    const { prisma } = await import('./prisma');
    const row = await prisma.product.findUnique({ where: { id } });
    if (!row) return null;
    return mapProduct(row);
  } catch { return null; }
}
