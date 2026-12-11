import { NavItem } from './types';

export const navigation: NavItem[] = [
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
          { label: 'GAMA TESLA 特斯拉專屬C系列隔熱紙優惠專案', href: 'https://gama-store.tw/product/gama-tesla-%e7%89%b9%e6%96%af%e6%8b%89%e5%b0%88%e5%b1%acc%e7%b3%bb%e5%88%97%e9%9a%94%e7%86%b1%e7%b4%99%e5%84%aa%e6%83%a0%e5%b0%88%e6%a1%88/' },
          { label: 'GAMA 線上預約方案', href: '/reservation' },
          { label: 'GAMA 一般車款C系列專案', href: 'https://gama-store.tw/product/gama-c%e7%b3%bb%e5%88%97%e5%b0%88%e6%a1%88/' },
          { label: 'GAMA TESLA 2026 早鳥線上預約', href: 'https://gama-store.tw/product/gama-tesla-%E7%B7%9A%E4%B8%8A%E9%A0%90%E7%B4%84%E6%96%B9%E6%A1%88/' },
          { label: 'GAMA 納智捷n7專案', href: 'https://gama-store.tw/product/%e7%b4%8d%e6%99%ba%e6%8d%b7-n7-%e8%bb%8a%e6%ac%be%e9%9a%94%e7%86%b1%e8%86%9c%e5%b0%88%e6%a1%88%ef%bc%8c%e7%b7%9a%e4%b8%8a%e9%a0%90%e7%b4%84%e9%80%81%e5%a5%bd%e7%a6%ae%e3%80%82/' },
          { label: 'GAMA MG全系列隔熱紙 2026 線上預約方案', href: 'https://gama-store.tw/product/gama-mg%E5%85%A8%E7%B3%BB%E5%88%97%E9%9A%94%E7%86%B1%E7%B4%99-2023-%E7%B7%9A%E4%B8%8A%E9%A0%90%E7%B4%84%E6%96%B9%E6%A1%88/' },
          { label: 'GAMA MG車款天窗TX系列售價', href: 'https://gama-store.tw/product/gama-mg%e8%bb%8a%e6%ac%be%e5%a4%a9%e7%aa%97%e5%94%ae%e5%83%b9/' },
          { label: 'GAMA KIA EV6全系列隔熱紙 2026 線上預約方案', href: 'https://gama-store.tw/product/gama-kia-ev6%E5%85%A8%E7%B3%BB%E5%88%97%E9%9A%94%E7%86%B1%E7%B4%99-2023-%E7%B7%9A%E4%B8%8A%E9%A0%90%E7%B4%84%E6%96%B9%E6%A1%88/' },
        ]
      },
      {
        label: 'GAMA 玻璃外貼膜方案',
        children: [
          { label: 'GAMA 冰盾前檔外貼隔熱膜', href: 'https://gama-store.tw/product/gama-%E5%86%B0%E7%9B%BE%E5%89%8D%E6%AA%94%E5%A4%96%E8%B2%BC%E9%9A%94%E7%86%B1%E7%B7%9A%E4%B8%8A%E9%A0%90%E7%B4%84/' },
          { label: 'GAMA 冰盾天窗外貼隔熱膜', href: 'https://gama-store.tw/product/gama-%e5%86%b0%e7%9b%be%e5%a4%96%e8%b2%bc%e9%9a%94%e7%86%b1%e7%b7%9a%e4%b8%8a%e9%a0%90%e7%b4%84/' },
        ]
      },
      {
        label: 'GAMA 車漆保護膜方案',
        children: [
          { label: 'GAMA PPF S10 "犀牛皮" 車體包膜(預約施工)', href: 'https://gama-store.tw/product/gama-ppf-s10-%e7%8a%80%e7%89%9b%e7%9a%ae-%e8%bb%8a%e9%ab%94%e5%8c%85%e8%86%9c%e9%a0%90%e7%b4%84%e6%96%bd%e5%b7%a5/' },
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
          { label: '紫爆 GAMA 翠光車漆保護水鍍膜', href: 'https://gama-store.tw/product/gama-%e8%bb%8a%e6%bc%86%e5%b0%88%e7%94%a8%e6%b0%b4%e9%8d%8d%e8%86%9c/' },
          { label: '紫爆 GAMA 鋼圈專用鐵粉清潔劑', href: 'https://gama-store.tw/product/gama-%e7%b4%ab%e7%88%86%e8%bc%aa%e5%b0%88%e7%94%a8%e9%90%b5%e7%b2%89%e6%b8%85%e6%bd%94%e5%8a%91/' },
          { label: '紫爆 GAMA 車漆專用鐵粉清潔劑', href: 'https://gama-store.tw/product/gama-%e7%b4%ab%e7%88%86%e8%bb%8a%e6%bc%86%e5%b0%88%e7%94%a8%e9%90%b5%e7%b2%89%e6%b8%85%e6%bd%94%e5%8a%91/' },
          { label: 'GAMA 頂級玻璃鍍膜', href: 'https://gama-store.tw/product/gama%e9%a0%82%e7%b4%9a%e7%8e%bb%e7%92%83%e9%8d%8d%e8%86%9c/' },
        ]
      },
      {
        label: 'GAMA 汽車配件',
        children: [
          { label: 'GAMA 特斯拉 Model Y/3 空氣濾網', href: 'https://gama-store.tw/product/gama-%e7%89%b9%e6%96%af%e6%8b%89-model-y-3-%e7%a9%ba%e6%b0%a3%e6%bf%be%e7%b6%b2/' },
          { label: 'GAMA 特斯拉 Model Y 天窗伸縮遮陽簾', href: 'https://gama-store.tw/product/gama-%E7%89%B9%E6%96%AF%E6%8B%89-model-y-%E5%A4%A9%E7%AA%97%E4%BC%B8%E7%B8%AE%E9%81%AE%E9%99%BD%E7%B0%BE/' },
        ]
      },
      {
        label: 'GAMA 汽車救援電池',
        children: [
          { label: 'GAMA救車電池 T500', href: 'https://gama-store.tw/product/gama%e6%95%91%e8%bb%8a%e9%9b%bb%e6%b1%a0-t500-gama%e9%9b%bb%e6%b1%a0-gama-%e7%b7%8a%e6%80%a5%e5%95%9f%e5%8b%95%e9%9b%bb%e6%ba%90/' },
          { label: 'GAMA救車電池 T400', href: 'https://gama-store.tw/product/gama%e6%95%91%e8%bb%8a%e9%9b%bb%e6%b1%a0t400-gama%e9%9b%bb%e6%b1%a0-gama%e7%b7%8a%e6%80%a5%e5%95%9f%e5%8b%95%e9%9b%bb%e6%ba%90/' },
        ]
      },
      {
        label: 'GAMA 機車電池',
        children: [
          { label: 'GAMA機車電池 GTX7A-BS7號電池', href: 'https://gama-store.tw/product/%e6%a1%83%e5%9c%92%e6%a9%9f%e8%bb%8a%e9%9b%bb%e6%b1%a07%e8%99%9f%e5%85%8d%e5%8a%a0%e6%b0%b4%e9%9b%bb%e6%b1%a0%e9%9b%bb%e7%93%b6%e5%85%a8%e6%96%b0gama%e9%9b%bb%e6%b1%a0gama%e6%a9%9f%e8%bb%8a/' },
          { label: 'GAMA機車電池 GTX7B-BS7號電池', href: 'https://gama-store.tw/product/%e6%a9%9f%e8%bb%8a%e9%9b%bb%e6%b1%a07b%e5%85%a8%e6%96%b0gama%e9%9b%bb%e6%b1%a0gama%e6%a9%9f%e8%bb%8a%e9%9b%bb%e6%b1%a0-gtx7b-bs7%e8%99%9f%e9%9b%bb%e6%b1%a07%e8%99%9f%e9%9b%bb%e7%93%b6%e5%85%8d/' },
          { label: 'GAMA機車電池 GTX5L-BS5號電池', href: 'https://gama-store.tw/product/%e5%8f%b0%e7%81%a3%e6%a9%9f%e8%bb%8a%e9%9b%bb%e6%b1%a05%e8%99%9fgama%e9%9b%bb%e6%b1%a0%e5%85%a8%e6%96%b0gama%e6%a9%9f%e8%bb%8a%e9%9b%bb%e6%b1%a0-gtx5l-bs%e6%a9%9f%e8%bb%8a5%e8%99%9f%e9%9b%bb%e6%b1%a05/' },
        ]
      },
    ]
  },
  {
    label: 'GAMA 會員',
    children: [
      { label: '註冊', href: '/register' },
      { label: '登入', href: '/login' },
      { label: '聯絡我們', href: 'https://gama-store.tw/%e8%81%af%e7%b5%a1%e6%88%91%e5%80%91/' },
      { label: 'GAMA 電子保卡', href: 'https://gama-tw.com/login' },
    ]
  },
  {
    label: '購物車',
    href: 'https://gama-store.tw/cart/'
  },
  {
    label: '購物需知',
    children: [
      { label: '付款方式', href: 'https://gama-store.tw/%e4%bb%98%e6%ac%be%e6%96%b9%e5%bc%8f/' },
      { label: '運送方式', href: 'https://gama-store.tw/%e9%81%8b%e9%80%81%e6%96%b9%e5%bc%8f/' },
      { label: '常見問題 FAQ', href: 'https://gama-store.tw/%e5%b8%b8%e8%a6%8b%e5%95%8f%e9%a1%8c-faq/' },
      { label: '退換貨說明', href: 'https://gama-store.tw/%e9%80%80%e6%8f%9b%e8%b2%a8%e8%aa%aa%e6%98%8e/' },
    ]
  },
];
