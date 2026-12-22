import { cacheTag } from 'next/cache';
import { Product } from './types';

/**
 * Fetch all products from the database.
 * Cached and invalidated via the 'products' tag.
 */
export async function getProducts(): Promise<Product[]> {
  'use cache';
  cacheTag('products');

  try {
    const { prisma } = await import('./prisma');
    const rows = await prisma.product.findMany({
      orderBy: { createdAt: 'asc' },
    });

  return rows.map((row) => ({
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
  }));
  } catch {
    return [];
  }
}

/**
 * Fetch a single product by slug.
 */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const { prisma } = await import('./prisma');
    const row = await prisma.product.findUnique({ where: { slug } });
    if (!row) return null;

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
    };
  } catch {
    return null;
  }
}
export async function getProductById(id: string): Promise<Product | null> {
  'use cache';
  cacheTag('products');

  try {
    const { prisma } = await import('./prisma');
    const row = await prisma.product.findUnique({ where: { id } });
    if (!row) return null;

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
    };
  } catch {
    return null;
  }
}
