import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../lib/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const productsData = [
  {
    name: 'GAMA TESLA 特斯拉專屬C系列隔熱紙優惠專案',
    image: '/assets/images/GAMA_Tesla_宣傳圖_第1張_車與價格_1200x1200_0-300x225.png',
    price: 13000,
    salePrice: 9999,
    status: 'in-stock',
    category: '隔熱紙',
  },
  {
    name: 'GAMA 2025 前檔外貼保護優惠活動，購買指定型號全車隔熱紙，送PET-S5前檔外貼防爆膜。',
    image: '/assets/images/GAMA送好禮2-300x225.jpg',
    price: 6000,
    status: 'out-of-stock',
    category: '玻璃外貼膜',
  },
  {
    name: 'GAMA救車電池 T500 GAMA電池 GAMA 緊急啟動電源',
    image: '/assets/images/tw-11134207-7r98w-lv437um7fapk07-300x225.jpg',
    price: 3900,
    salePrice: 3400,
    status: 'in-stock',
    category: '救援電池',
  },
  {
    name: 'GAMA救車電池T400 GAMA電池 GAMA緊急啟動電源',
    image: '/assets/images/tw-11134207-7r990-lv2zwcl27s4pff-300x225.jpg',
    price: 3200,
    salePrice: 2700,
    status: 'in-stock',
    category: '救援電池',
  },
  {
    name: '台灣機車電池5號GAMA電池全新GAMA機車電池 GTX5L-BS機車5號電池5號電瓶免加水電池機車電池全新GAMA電池',
    image: '/assets/images/5L-白_0-300x225.png',
    price: 680,
    salePrice: 420,
    status: 'in-stock',
    category: '機車電池',
  },
  {
    name: '機車電池7B全新GAMA電池GAMA機車電池 GTX7B-BS7號電池7號電瓶免加水電池電瓶',
    image: '/assets/images/7B-白_0-300x225.png',
    price: 850,
    salePrice: 570,
    status: 'in-stock',
    category: '機車電池',
  },
  {
    name: '桃園機車電池7號#免加水電池電瓶#全新GAMA電池#GAMA機車電池 #GTX7A-BS7號電池7號電瓶',
    image: '/assets/images/7A-白_0-300x225.png',
    price: 760,
    salePrice: 460,
    status: 'in-stock',
    category: '機車電池',
  },
  {
    name: 'GAMA MG車款天窗TX系列售價',
    image: '/assets/images/messageImage_1677668457287-300x225.jpg',
    price: 18000,
    salePrice: 15000,
    status: 'in-stock',
    category: '隔熱紙',
  },
  {
    name: '納智捷 n7 車款隔熱膜專案，線上預約送好禮。',
    image: '/assets/images/messageImage_1704182869405-300x225.jpg',
    price: 2000,
    status: 'in-stock',
    category: '隔熱紙',
  },
  {
    name: '紫爆 GAMA 翠光車漆保護水鍍膜 (3瓶免運費)',
    image: '/assets/images/水渡膜240X140_工作區域-1-300x225.jpg',
    price: 399,
    salePrice: 350,
    status: 'in-stock',
    category: '車漆保護膜',
  },
  {
    name: 'GAMA頂級玻璃鍍膜',
    image: '/assets/images/k5-300x225.png',
    price: 550,
    salePrice: 300,
    status: 'in-stock',
    category: '美容',
  },
  {
    name: 'GAMA 冰盾前檔外貼隔熱 線上預約',
    image: '/assets/images/PETS6T-300x225.png',
    price: 13000,
    priceMax: 15000,
    status: 'in-stock',
    category: '玻璃外貼膜',
  },
  {
    name: 'GAMA PPF S10 "犀牛皮" 車體包膜(預約施工)',
    image: '/assets/images/截圖-2023-05-31-下午6.53.23-300x225.png',
    price: 10000,
    status: 'in-stock',
    category: '車漆保護膜',
  },
  {
    name: 'GAMA 特斯拉 Model Y "天窗冰盾遮陽簾"',
    image: '/assets/images/messageImage_1685937340457-300x225.jpg',
    price: 11000,
    salePrice: 8500,
    status: 'in-stock',
    category: '配件',
  },
  {
    name: 'GAMA 空氣濾網',
    image: '/assets/images/messageImage_1694401318313-300x225.jpg',
    price: 1200,
    salePrice: 750,
    status: 'in-stock',
    category: '配件',
  },
  {
    name: 'GAMA 特斯拉 Model Y/3 空氣濾網',
    image: '/assets/images/18-2-300x225.jpg',
    price: 1000,
    salePrice: 750,
    status: 'in-stock',
    category: '配件',
  },
  {
    name: 'GAMA KIA EV6/EV9 全系列隔熱紙 2026 線上預約方案',
    image: '/assets/images/messageImage_1677670559617-300x225.jpg',
    price: 6000,
    status: 'in-stock',
    category: '隔熱紙',
  },
  {
    name: 'GAMA MG全系列隔熱紙 2026 線上預約方案',
    image: '/assets/images/messageImage_1677668457287-300x225.jpg',
    price: 6000,
    status: 'in-stock',
    category: '隔熱紙',
  },
  {
    name: 'GAMA C系列專案',
    image: '/assets/images/截圖-2023-03-01-下午1.23.52-300x225.jpg',
    price: 4680,
    priceMax: 17000,
    status: 'in-stock',
    category: '隔熱紙',
  },
  {
    name: 'GAMA 冰盾天窗外貼隔熱 線上預約',
    image: '/assets/images/冰盾海報S7-300x225.jpg',
    price: 4000,
    priceMax: 11000,
    status: 'in-stock',
    category: '玻璃外貼膜',
  },
  {
    name: 'GAMA 特斯拉隔熱紙 2026 早鳥線上預約方案',
    image: '/assets/images/gamastore-2026-300x225.png',
    price: 6000,
    status: 'in-stock',
    category: '隔熱紙',
  },
  {
    name: 'GAMA線上預約送好禮',
    image: '/assets/images/S__26329107-300x225.jpg',
    price: 3000,
    status: 'in-stock',
    category: '隔熱紙',
  },
  {
    name: '歐力馬 打氣補胎二合一',
    image: '/assets/images/22_0004_1-300x225.png',
    price: 2300,
    salePrice: 2000,
    status: 'in-stock',
    category: '配件',
  },
  {
    name: '紫爆 GAMA 鋼圈專用鐵粉清潔劑 (3瓶免運費)',
    image: '/assets/images/鋼圈240X140_工作區域-1-300x225.jpg',
    price: 399,
    salePrice: 350,
    status: 'in-stock',
    category: '美容',
  },
];

async function main() {
  console.log('Seeding products...');

  // delete existing records first so seed is idempotent
  await prisma.product.deleteMany();

  for (const data of productsData) {
    await prisma.product.create({ data });
  }

  console.log(`✅ Seeded ${productsData.length} products`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
