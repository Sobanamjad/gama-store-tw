import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../lib/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Helper to create item and return id
async function create(label: string, href: string | null, parentId: string | null, order: number) {
  return prisma.navigationItem.create({
    data: { label, href, parentId, order },
  });
}

async function main() {
  console.log('Seeding navigation...');
  await prisma.navigationItem.deleteMany();

  // Top level items
  const home    = await create('GAMA 官網首頁', 'https://www.gama.tw/', null, 1);
  const shop    = await create('GAMA 商城',      '/',                    null, 2);
  const plans   = await create('GAMA方案',        null,                   null, 3);
  const store   = await create('GAMA 汽車/機車百貨', null,                null, 4);
  const member  = await create('GAMA 會員',        null,                   null, 5);
  const cart    = await create('購物車',            '/cart',                null, 6);
  const info    = await create('購物需知',           null,                   null, 7);

  // GAMA方案 children
  const film    = await create('GAMA 隔熱紙方案',   null, plans.id, 1);
  const glass   = await create('GAMA 玻璃外貼膜方案', null, plans.id, 2);
  const ppfCat  = await create('GAMA 車漆保護膜方案', null, plans.id, 3);

  // 隔熱紙方案 children
  await create('GAMA TESLA 特斯拉專屬C系列隔熱紙優惠專案', '/products/tesla-c-series', film.id, 1);
  await create('GAMA 線上預約方案',                          '/products/reservation',    film.id, 2);
  await create('GAMA 一般車款C系列專案',                     '/products/c-series',       film.id, 3);
  await create('GAMA TESLA 2026 早鳥線上預約',               '/products/tesla-2026',     film.id, 4);
  await create('GAMA 納智捷n7專案',                          '/products/n7',             film.id, 5);
  await create('GAMA MG全系列隔熱紙 2026 線上預約方案',      '/products/mg',             film.id, 6);
  await create('GAMA MG車款天窗TX系列售價',                  '/products/mg-tx',          film.id, 7);
  await create('GAMA KIA EV6全系列隔熱紙 2026 線上預約方案', '/products/kia-ev6',        film.id, 8);

  // 玻璃外貼膜方案 children
  await create('GAMA 冰盾前檔外貼隔熱膜', '/products/ice-shield-front',   glass.id, 1);
  await create('GAMA 冰盾天窗外貼隔熱膜', '/products/ice-shield-sunroof', glass.id, 2);

  // 車漆保護膜方案 children
  await create('GAMA PPF S10 "犀牛皮" 車體包膜(預約施工)', '/products/ppf-s10', ppfCat.id, 1);

  // 汽車/機車百貨 children
  const beauty  = await create('GAMA 汽車/機車美容', null, store.id, 1);
  const acc     = await create('GAMA 汽車配件',       null, store.id, 2);
  const rescue  = await create('GAMA 汽車救援電池',   null, store.id, 3);
  const moto    = await create('GAMA 機車電池',       null, store.id, 4);

  // 美容 children
  await create('紫爆 GAMA 翠光車漆保護水鍍膜', '/products/water-coating',  beauty.id, 1);
  await create('紫爆 GAMA 鋼圈專用鐵粉清潔劑', '/products/wheel-cleaner',  beauty.id, 2);
  await create('紫爆 GAMA 車漆專用鐵粉清潔劑', '/products/paint-cleaner',  beauty.id, 3);
  await create('GAMA 頂級玻璃鍍膜',             '/products/glass-coating',  beauty.id, 4);

  // 汽車配件 children
  await create('GAMA 特斯拉 Model Y/3 空氣濾網',   '/products/air-filter', acc.id, 1);
  await create('GAMA 特斯拉 Model Y 天窗伸縮遮陽簾', '/products/sunshade', acc.id, 2);

  // 救援電池 children
  await create('GAMA救車電池 T500', '/products/t500', rescue.id, 1);
  await create('GAMA救車電池 T400', '/products/t400', rescue.id, 2);

  // 機車電池 children
  await create('GAMA機車電池 GTX7A-BS7號電池', '/products/gtx7a', moto.id, 1);
  await create('GAMA機車電池 GTX7B-BS7號電池', '/products/gtx7b', moto.id, 2);
  await create('GAMA機車電池 GTX5L-BS5號電池', '/products/gtx5l', moto.id, 3);

  // 會員 children
  await create('註冊',          '/register',              member.id, 1);
  await create('登入',          '/login',                 member.id, 2);
  await create('聯絡我們',      '/contact',               member.id, 3);
  await create('GAMA 電子保卡', 'https://gama-tw.com/login', member.id, 4);

  // 購物需知 children
  await create('付款方式',      '/payment',  info.id, 1);
  await create('運送方式',      '/shipping', info.id, 2);
  await create('常見問題 FAQ',  '/faq',      info.id, 3);
  await create('退換貨說明',    '/returns',  info.id, 4);

  const total = await prisma.navigationItem.count();
  console.log(`✅ Seeded ${total} navigation items`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
