import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../lib/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const footerData = [
  // Column 1 — GAMA 方案
  { label: 'GAMA TESLA C系列專案',    href: '/tesla-c-series',    column: 1, order: 1 },
  { label: 'GAMA 線上預約方案',        href: '/reservation',       column: 1, order: 2 },
  { label: 'GAMA 一般車款C系列專案',   href: '/c-series',          column: 1, order: 3 },
  { label: 'GAMA TESLA 2026 早鳥預約', href: '/tesla-2026',        column: 1, order: 4 },
  { label: 'GAMA 納智捷n7專案',        href: '/n7',                column: 1, order: 5 },
  { label: 'GAMA MG全系列 2026',       href: '/mg',                column: 1, order: 6 },
  { label: 'GAMA MG TX系列',           href: '/mg-tx',             column: 1, order: 7 },
  { label: 'GAMA KIA EV6 2026',        href: '/kia-ev6',           column: 1, order: 8 },

  // Column 2 — 玻璃外貼膜 & PPF
  { label: 'GAMA 冰盾前檔外貼隔熱',   href: '/ice-shield-front',   column: 2, order: 1 },
  { label: 'GAMA 冰盾天窗外貼隔熱',   href: '/ice-shield-sunroof', column: 2, order: 2 },
  { label: 'GAMA PPF S10 犀牛皮',      href: '/ppf-s10',            column: 2, order: 3 },
  { label: '翠光車漆保護水鍍膜',       href: '/water-coating',      column: 2, order: 4 },
  { label: '鋼圈專用鐵粉清潔劑',       href: '/wheel-cleaner',      column: 2, order: 5 },
  { label: '車漆專用鐵粉清潔劑',       href: '/paint-cleaner',      column: 2, order: 6 },
  { label: 'GAMA 頂級玻璃鍍膜',        href: '/glass-coating',      column: 2, order: 7 },

  // Column 3 — 配件 & 電池
  { label: 'GAMA 特斯拉空氣濾網',      href: '/air-filter',  column: 3, order: 1 },
  { label: 'GAMA 天窗冰盾遮陽簾',      href: '/sunshade',    column: 3, order: 2 },
  { label: 'GAMA救車電池 T500',         href: '/t500',        column: 3, order: 3 },
  { label: 'GAMA救車電池 T400',         href: '/t400',        column: 3, order: 4 },
  { label: 'GAMA機車電池 GTX7A',        href: '/gtx7a',       column: 3, order: 5 },
  { label: 'GAMA機車電池 GTX7B',        href: '/gtx7b',       column: 3, order: 6 },
  { label: 'GAMA機車電池 GTX5L',        href: '/gtx5l',       column: 3, order: 7 },

  // Column 4 — 購物需知 & 會員
  { label: '付款方式',      href: '/payment',  column: 4, order: 1 },
  { label: '運送方式',      href: '/shipping', column: 4, order: 2 },
  { label: '常見問題 FAQ',  href: '/faq',      column: 4, order: 3 },
  { label: '退換貨說明',    href: '/returns',  column: 4, order: 4 },
  { label: '聯絡我們',      href: '/contact',  column: 4, order: 5 },
  { label: '購物車',        href: '/cart',     column: 4, order: 6 },
  { label: '會員登入',      href: '/login',    column: 4, order: 7 },
  { label: '會員註冊',      href: '/register', column: 4, order: 8 },
];

async function main() {
  console.log('Seeding footer items...');
  await prisma.footerItem.deleteMany();
  for (const item of footerData) {
    await prisma.footerItem.create({ data: item });
  }
  console.log(`✅ Seeded ${footerData.length} footer items`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
