import { NavItem } from './types';

export const navigation: NavItem[] = [
  {
    label: 'GAMA 官網首頁',
    href: 'https://www.gama.tw/'
  },
  {
    label: 'GAMA 商城',
    href: '/shop'
  },
  {
    label: 'GAMA方案',
    children: [
      { label: '隔熱紙', href: '/category/隔熱紙' },
      { label: '玻璃外貼膜', href: '/category/玻璃外貼膜' },
      { label: '車漆保護膜', href: '/category/車漆保護膜' }
    ]
  },
  {
    label: 'GAMA 汽車/機車百貨',
    children: [
      { label: '美容', href: '/category/美容' },
      { label: '配件', href: '/category/配件' },
      { label: '救援電池', href: '/category/救援電池' },
      { label: '機車電池', href: '/category/機車電池' }
    ]
  },
  {
    label: 'GAMA 會員',
    children: [
      { label: '註冊', href: '/register' },
      { label: '登入', href: '/login' },
      { label: '聯絡我們', href: '/contact' },
      { label: '電子保卡', href: '/warranty' }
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
      { label: 'FAQ', href: '/faq' },
      { label: '退換貨說明', href: '/returns' }
    ]
  }
];
