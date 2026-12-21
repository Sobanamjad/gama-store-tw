import { NavItem } from './types';
import { prisma } from './prisma';

// Hardcoded navigation as fallback (will be replaced with database)
export const fallbackNavigation: NavItem[] = [
  {
    label: 'GAMA 官網首頁',
    href: 'https://www.gama.tw/'
  },
  {
    label: 'GAMA 商城',
    href: '/'
  },
  {
    label: 'GAMA方案',
    children: [
      {
        label: 'GAMA 隔熱紙方案',
        children: [
          { label: 'GAMA TESLA 特斯拉專屬C系列隔熱紙優惠專案', href: '/tesla-c-series' },
          { label: 'GAMA 線上預約方案', href: '/reservation' },
          { label: 'GAMA 一般車款C系列專案', href: '/c-series' },
          { label: 'GAMA TESLA 2026 早鳥線上預約', href: '/tesla-2026' },
          { label: 'GAMA 納智捷n7專案', href: '/n7' },
          { label: 'GAMA MG全系列隔熱紙 2026 線上預約方案', href: '/mg' },
          { label: 'GAMA MG車款天窗TX系列售價', href: '/mg-tx' },
          { label: 'GAMA KIA EV6全系列隔熱紙 2026 線上預約方案', href: '/kia-ev6' },
        ]
      },
      {
        label: 'GAMA 玻璃外貼膜方案',
        children: [
          { label: 'GAMA 冰盾前檔外貼隔熱膜', href: '/ice-shield-front' },
          { label: 'GAMA 冰盾天窗外貼隔熱膜', href: '/ice-shield-sunroof' },
        ]
      },
      {
        label: 'GAMA 車漆保護膜方案',
        children: [
          { label: 'GAMA PPF S10 "犀牛皮" 車體包膜(預約施工)', href: '/ppf-s10' },
        ]
      },
    ]
  },
  {
    label: 'GAMA 汽車/機車百貨',
    children: [
      {
        label: 'GAMA 汽車/機車美容',
        children: [
          { label: '紫爆 GAMA 翠光車漆保護水鍍膜', href: '/water-coating' },
          { label: '紫爆 GAMA 鋼圈專用鐵粉清潔劑', href: '/wheel-cleaner' },
          { label: '紫爆 GAMA 車漆專用鐵粉清潔劑', href: '/paint-cleaner' },
          { label: 'GAMA 頂級玻璃鍍膜', href: '/glass-coating' },
        ]
      },
      {
        label: 'GAMA 汽車配件',
        children: [
          { label: 'GAMA 特斯拉 Model Y/3 空氣濾網', href: '/air-filter' },
          { label: 'GAMA 特斯拉 Model Y 天窗伸縮遮陽簾', href: '/sunshade' },
        ]
      },
      {
        label: 'GAMA 汽車救援電池',
        children: [
          { label: 'GAMA救車電池 T500', href: '/t500' },
          { label: 'GAMA救車電池 T400', href: '/t400' },
        ]
      },
      {
        label: 'GAMA 機車電池',
        children: [
          { label: 'GAMA機車電池 GTX7A-BS7號電池', href: '/gtx7a' },
          { label: 'GAMA機車電池 GTX7B-BS7號電池', href: '/gtx7b' },
          { label: 'GAMA機車電池 GTX5L-BS5號電池', href: '/gtx5l' },
        ]
      },
    ]
  },
  {
    label: 'GAMA 會員',
    children: [
      { label: '註冊', href: '/register' },
      { label: '登入', href: '/login' },
      { label: '聯絡我們', href: '/contact' },
      { label: 'GAMA 電子保卡', href: 'https://gama-tw.com/login' },
    ]
  },
  {
    label: '購物車',
    href: '/cart'
  },
  {
    label: '購物需知',
    children: [
      { label: '付款方式', href: '/payment' },
      { label: '運送方式', href: '/shipping' },
      { label: '常見問題 FAQ', href: '/faq' },
      { label: '退換貨說明', href: '/returns' },
    ]
  },
];

// Export navigation for now - will be dynamic in the future
export const navigation = fallbackNavigation;

// Function to fetch navigation from database (for admin panel)
export async function getNavigationFromDB(): Promise<NavItem[]> {
  const items = await prisma.navigationItem.findMany({
    orderBy: { order: 'asc' },
  });

  // Build tree structure
  const itemMap = new Map(items.map((item) => [item.id, { ...item, children: [] as NavItem[] }]));
  const rootItems: NavItem[] = [];

  for (const item of items) {
    const navItem = itemMap.get(item.id)!;
    if (item.parentId) {
      const parent = itemMap.get(item.parentId);
      if (parent) {
        parent.children = parent.children || [];
        parent.children.push({
          label: navItem.label,
          href: navItem.href || undefined,
          children: navItem.children,
        });
      }
    } else {
      rootItems.push({
        label: navItem.label,
        href: navItem.href || undefined,
        children: navItem.children,
      });
    }
  }

  return rootItems;
}
