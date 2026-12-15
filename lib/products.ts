import { cacheTag } from 'next/cache';
import { prisma } from './prisma';
import { Product } from './types';

/**
 * Fetch all products from the database.
 * Cached and invalidated via the 'products' tag.
 */
export async function getProducts(): Promise<Product[]> {
  'use cache';
  cacheTag('products');

  try {
    const rows = await prisma.product.findMany({
      orderBy: { createdAt: 'asc' },
    });

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      image: row.image,
      price: row.price,
      ...(row.salePrice != null ? { salePrice: row.salePrice } : {}),
      ...(row.priceMax != null ? { priceMax: row.priceMax } : {}),
      status: row.status === 'out-of-stock' ? 'out-of-stock' : 'in-stock',
      category: row.category,
    }));
  } catch {
    return [];
  }
}

/**
 * Fetch a single product by id.
 */
export async function getProductById(id: string): Promise<Product | null> {
  'use cache';
  cacheTag('products');

  try {
    const row = await prisma.product.findUnique({ where: { id } });
    if (!row) return null;

    return {
      id: row.id,
      name: row.name,
      image: row.image,
      price: row.price,
      ...(row.salePrice != null ? { salePrice: row.salePrice } : {}),
      ...(row.priceMax != null ? { priceMax: row.priceMax } : {}),
      status: row.status === 'out-of-stock' ? 'out-of-stock' : 'in-stock',
      category: row.category,
    };
  } catch {
    return null;
  }
}
