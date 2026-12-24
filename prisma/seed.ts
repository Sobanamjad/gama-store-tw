import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../lib/generated/prisma/client';
import 'dotenv/config';

const DATABASE_URL = process.env.DATABASE_URL;
console.log('DATABASE_URL:', DATABASE_URL);

const adapter = new PrismaPg({ connectionString: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const productsData = [
  // ─────────────────────────────────────────────────────────────
  // 1. tesla-c-series
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'tesla-c-series',
    name: 'GAMA TESLA 特斯拉專屬C系列隔熱紙優惠專案',
    image: '/assets/images/tesla-promo-1-600x600.png',
    price: 13000,
    salePrice: 9999,
    priceMax: null,
    status: 'in-stock',
    category: '隔熱紙',
    galleryImages: [
      '/assets/images/tesla-promo-1-600x600.png',
    ],
    descriptionHtml: `
<img src="/assets/images/tesla-banner.jpg" alt="GAMA Tesla Banner" style="width:100%;height:auto">
<h1><span style="color:#0000ff"><strong>活動說明</strong></span></h1>
<p><span style="color:#333333">Tesla Model 3、Model Y 車主看過來！<br>GAMA 特別推出特斯拉專屬隔熱紙優惠專案，指定採用 GAMA C 系列隔熱紙，針對前擋風玻璃及左右前側窗提供專屬優惠，讓車主在兼顧隔熱、防曬與行車視野的同時，也能替愛車升級舒適的駕駛環境。</span></p>
<p><span style="color:#333333">即日起透過 GAMA 官方網站完成線上預約及刷卡付款，即可參加特斯拉限定專案，享有專案優惠價格，更可優先安排施工時間與地點。</span></p>
<table>
  <tbody>
    <tr><td><strong>適用車款</strong></td><td>Tesla Model 3、Tesla Model Y</td></tr>
    <tr><td><strong>指定產品</strong></td><td>GAMA C 系列隔熱紙</td></tr>
    <tr><td><strong>施工範圍</strong></td><td>前擋風玻璃＋左右前側窗</td></tr>
    <tr><td><strong>專案優惠價</strong></td><td><strong><span style="color:#ff0000">NT$9,999</span></strong></td></tr>
  </tbody>
</table>
<h2>✅ <span style="color:#0000ff">隔熱紙規格介紹</span></h2>
<p><span style="color:#333333">GAMA C 系列針對不同車窗位置，提供適合的透視率配置。前擋風玻璃採用 <strong>C70 型號</strong>，透視率達 70%，隔紅外線率 90–95%、隔紫外線率 99%；左右兩側車窗則搭配 <strong>C45 型號</strong>，透視率為 45%，同樣具備 90–95% 隔紅外線率及 99% 隔紫外線率，並提供 73% 總太陽能阻隔率（TSER）。</span></p>
<table>
  <thead>
    <tr><td><strong>規格項目</strong></td><td><strong>前檔 C70</strong></td><td><strong>左右側窗 C45</strong></td></tr>
  </thead>
  <tbody>
    <tr><td><strong>透視率 VLT</strong></td><td>71%</td><td>45%</td></tr>
    <tr><td><strong>隔紅外線率 IRR</strong></td><td>90-95%</td><td>90-95%</td></tr>
    <tr><td><strong>隔紫外線率 UV</strong></td><td>99%</td><td>99%</td></tr>
    <tr><td><strong>總太陽能阻隔率 TSER</strong></td><td>69%</td><td>73%</td></tr>
  </tbody>
</table>
<img src="/assets/images/tesla-promo-2.png" alt="GAMA Tesla 規格與預約" style="width:100%;height:auto">
<h2>✅ <span style="color:#0000ff">線上預約專案</span></h2>
<p><span style="color:#333333">官網限定！即日起開放 Tesla Model 3、Model Y 車主線上預約 GAMA C 系列隔熱紙專案。<br>指定前檔加左右前側窗施工方案，專案優惠價只要 <span style="color:#ff0000">NT$9,999！</span></span></p>
<h2>✅ <span style="color:#0000ff">活動日期</span></h2>
<p><span style="color:#333333">即日起開放預約。如需訂購及刷卡方案相關資訊，請洽詢 GAMA 線上小編。</span></p>
<h2>✅ <span style="color:#0000ff">線上小編</span></h2>
<p><span style="color:#333333">官方 LINE 預約及活動諮詢：</span></p>
<p><a href="https://lin.ee/Ym3jNGO" style="color:#008000">https://lin.ee/Ym3jNGO</a></p>
<h2>✅ <span style="color:#0000ff">專案內容</span></h2>
<ol>
  <li><span style="color:#333333">Tesla Model 3、Model Y 車主指定 GAMA C 系列隔熱紙方案，並完成線上刷卡預約付款。</span></li>
  <li><span style="color:#333333">完成預約及付款程序後，可享有優先安排施工時間與地點的服務。</span></li>
  <li><span style="color:#333333">本專案施工範圍為前擋風玻璃及左右前側窗，專案優惠價 NT$9,999。</span></li>
</ol>
<h2>✅ <span style="color:#0000ff">注意事項</span></h2>
<ol>
  <li><span style="color:#333333">GAMA 隔熱紙線上預約專案須先完成線上刷卡預付款項。付款成功滿 7 天後，恕無法取消預約；如需取消預約，請聯絡官方客服辦理。</span></li>
  <li><span style="color:#333333">臺灣柯美股份有限公司保留本活動內容修改之權利，並有權決定取消、終止、修改活動細項或暫停活動，敬請見諒。</span></li>
  <li><span style="color:#333333">如遇不可抗力因素，主辦單位保留延後舉辦或取消活動之權利。</span></li>
  <li><span style="color:#333333">本活動如有任何未盡事宜，悉依主辦單位相關規定辦理。</span></li>
  <li><span style="color:#333333">主辦單位保留擴大、取消或終止本活動全部或部分內容，以及修改活動規則之權利。</span></li>
  <li><span style="color:#333333">活動如發生任何爭議，悉依主辦單位最終公告及相關規定辦理。</span></li>
</ol>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 2. reservation
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'reservation',
    name: 'GAMA線上預約送好禮',
    image: '/assets/images/reservation-S__26329107-600x319.jpg',
    price: 3000,
    salePrice: null,
    priceMax: null,
    status: 'in-stock',
    category: '隔熱紙',
    galleryImages: [
      '/assets/images/reservation-S__26329107-600x319.jpg',
      '/assets/images/reservation-S__34578500.webp',
      '/assets/images/reservation-S__34578496.webp',
      '/assets/images/reservation-S__34578497.webp',
      '/assets/images/reservation-S__34578498.webp',
      '/assets/images/reservation-S__34578499.webp',
      '/assets/images/reservation-k5.webp',
      '/assets/images/reservation-gift-usb.jpg',
    ],
    descriptionHtml: `
<h3><span style="color:#000000">✅<strong><span style="color:#0000ff">線上預約專案 :</span></strong></span></h3>
<p><strong><span style="color:#000000">官網限定，即日起線上預約，線上刷卡預付3000元訂金，可享GAMA預約小禮品。</span></strong></p>
<h3><span style="color:#0000ff"><strong>✅活動日期 :</strong></span></h3>
<p><strong><span style="color:#000000">2026開始，訂購刷卡方案請與GAMA小編聯繫.</span></strong></p>
<h3><span style="color:#000000">✅<strong><span style="color:#0000ff">線上小編 :</span></strong></span></h3>
<p><strong><span style="color:#000000">https://lin.ee/Ym3jNGO</span></strong></p>
<h3><span style="color:#0000ff"><strong>✅專案內容 :</strong></span></h3>
<p><strong><span style="color:#000000">1. 車主指定GAMA隔熱紙方案，並完成線上刷卡預定車主.</span></strong></p>
<p><strong><span style="color:#000000">A. 可享有優先排定施工時間和地點.</span></strong><br><strong><span style="color:#000000">B. 贈送GAMA小禮品</span></strong></p>
<h3><span style="color:#000000">✅<strong><span style="color:#0000ff">注意事項 :</span></strong></span></h3>
<p><strong><span style="color:#000000">1. 本活動由臺灣柯美GAMA免費贈送，折價優惠及活動贈品均由臺灣柯美主辦提供.</span></strong></p>
<p><strong><span style="color:#000000">2. GAMA隔熱紙線上預約專案須先完成線上刷卡預付金額，付款成功3天後，無法取消預約.(取消預約請聯絡官方客服)</span></strong></p>
<p><strong><span style="color:#000000">3. 施工完成，填寫電子保卡後，會安排寄出贈品.</span></strong></p>
<p><strong><span style="color:#000000">4. 本專案數量有限，贈品送完為止.</span></strong></p>
<p><strong><span style="color:#000000">5. 此方案訂購價格3000元，會在施工完成後、付款時，依照客人選擇的系列方案總價中扣除.</span></strong></p>
<p><strong><span style="color:#000000">6.臺灣柯美股份有限公司保留以上活動內容修改之權益，並有權決定取消、終止、修改活動細項或暫停活動…等權利。敬請見諒!</span></strong></p>
<p><strong><span style="color:#000000">7. 若因遇不可抗力因素，活動將有延後舉辦或取消可能.</span></strong></p>
<p><strong><span style="color:#000000">8. 此活動入有任何其他未盡事宜，悉依主辦單位相關規定.</span></strong></p>
<p><strong><span style="color:#000000">9. 主辦單位保留擴大、取消或終止該活動之全部或其中任何一部份並對規則作出修改之權利.</span></strong></p>
<p><strong><span style="color:#000000">10. 活動如發生任何爭議修改，概以主辦單位之決定為準，無須事前通知.</span></strong></p>
<h2><strong><span style="color:#0000ff">USB充電器</span></strong></h2>
<p><img src="/assets/images/reservation-gift-usb.jpg" alt="USB充電器" style="width:100%;height:auto"></p>
<h2><span style="color:#0000ff"><strong>玻璃鍍膜組</strong></span></h2>
<p><img src="/assets/images/reservation-k5.webp" alt="玻璃鍍膜組" style="width:100%;height:auto"></p>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 3. c-series
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'c-series',
    name: 'GAMA C系列專案',
    image: '/assets/images/c-series-main.jpg',
    price: 4680,
    salePrice: null,
    priceMax: 17000,
    status: 'in-stock',
    category: '隔熱紙',
    galleryImages: [
      '/assets/images/c-series-main.jpg',
    ],
    descriptionHtml: `
<h3><span style="color:#0000ff">✅<strong>線上預約專案 :</strong></span></h3>
<p><span style="color:#333333"><strong>官網限定，即日起線上預約C系列專案。</strong></span></p>
<h3><span style="color:#0000ff"><strong>✅活動日期 :</strong></span></h3>
<p><span style="color:#333333"><strong>2026開始，訂購刷卡方案請與GAMA小編聯繫.</strong></span></p>
<h3><span style="color:#0000ff">✅<strong>線上小編 :</strong></span></h3>
<p><span style="color:#333333"><strong>https://lin.ee/Ym3jNGO</strong></span></p>
<h3><span style="color:#333333"><strong>✅<span style="color:#0000ff">專案內容 :</span></strong></span></h3>
<p><span style="color:#333333"><strong>1. 車主指定GAMA隔熱紙方案，並完成線上刷卡預定車主.</strong></span></p>
<p><span style="color:#333333"><strong>可享有優先排定施工時間和地點.</strong></span></p>
<h3><span style="color:#0000ff">✅<strong>注意事項 :</strong></span></h3>
<p><span style="color:#333333"><strong>1. GAMA隔熱紙線上預約專案須先完成線上刷卡預付金額，付款成功7天後，無法取消預約.(取消預約請聯絡官方客服)</strong></span></p>
<p><span style="color:#333333"><strong>2.臺灣柯美股份有限公司保留以上活動內容修改之權益，並有權決定取消、終止、修改活動細項或暫停活動…等權利。敬請見諒!</strong></span></p>
<p><span style="color:#333333"><strong>3. 若因遇不可抗力因素，活動將有延後舉辦或取消可能.</strong></span></p>
<p><span style="color:#333333"><strong>4. 此活動入有任何其他未盡事宜，悉依主辦單位相關規定.</strong></span></p>
<p><span style="color:#333333"><strong>5. 主辦單位保留擴大、取消或終止該活動之全部或其中任何一部份並對規則作出修改之權利.</strong></span></p>
<p><span style="color:#333333"><strong>6. 活動如發生任何爭議修改，概以主辦單位之決定為準，無須事前通知.</strong></span></p>
<p><strong><span style="color:#000000">7. 此方案不含天窗，且不適用於KIA、MG、特斯拉車款.</span></strong></p>
<hr>
<p><span style="color:#000000">✅GAMA隔熱紙翠鑽C系列神秘黑隔熱紙，運用了獨特奈米碳黑科技，將奈米化的無機奈米碳顆粒材料，混合兩款不同的奈米顆粒均勻塗佈在薄膜面上，不影響隔熱紙的清晰度並有效阻隔熱能的穿透，提高玻璃防爆效果，讓行駛更佳安全舒適。</span></p>
<p><span style="color:#000000">✅產品特點：</span><br>
<span style="color:#000000">* 高達90～95%的超高紅外線阻隔效果及隔絕紫外線效果高達99%，有效守護肌膚健康，並減緩汽車皮件等內裝變質。</span><br>
<span style="color:#000000">* 運用超精密的日本塗佈機器及獨特塗佈技術，製造出高清晰低霧度的高規格產品。</span><br>
<span style="color:#000000">* 奈米陶瓷隔熱不含金屬材質，不影響手機訊號、GPS、eTag、門禁系統等電子訊號。</span></p>
<p><span style="color:#000000">* 運用特殊虹膜聚焦創新科技，特殊虹膜科技達到高隱密高隔熱的超越效果！</span></p>
<img src="/assets/images/c-series-data.jpg" alt="GAMA C系列隔熱紙數據" style="width:100%;height:auto">
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 4. tesla-2026
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'tesla-2026',
    name: 'GAMA 特斯拉隔熱紙 2026 早鳥線上預約方案',
    image: '/assets/images/tesla2026-main.png',
    price: 6000,
    salePrice: null,
    priceMax: null,
    status: 'in-stock',
    category: '隔熱紙',
    galleryImages: [
      '/assets/images/tesla2026-main.png',
    ],
    descriptionHtml: `
<h3><span style="color:#0000ff">✅<strong>早鳥預約專案 :</strong></span></h3>
<p><strong>2026 TESLA交車，<br>GAMA線上預約，邀您一起領尊榮好禮！<br>消費滿28999元即享以下6禮選1，送完為止！</strong></p>
<ol>
  <li><strong>GAMA兔兔手機架套裝（3色1套，價值2000元）</strong></li>
  <li><strong>GAMA 特斯拉車牌架現場安裝，煥新Y不適用（價值1500元）</strong></li>
  <li><strong>GAMA 冰盾折價劵1000元</strong></li>
  <li><strong>GAMA 輪胎折價劵2000元</strong></li>
  <li><strong>GAMA 特斯拉Model Y/3 空氣濾網 (2年內2套)<span style="color:#ff0000">(DIY更換，GAMA不提供更換服務)</span></strong></li>
  <li><strong>GAMA 特斯拉Model Y/3 螢幕保護貼 (價值1000元)</strong></li>
</ol>
<h3><span style="color:#0000ff">✅<strong>活動日期 :</strong></span></h3>
<p><strong>2026，本專案價格依GAMA官網特斯拉車主TESLA專案價公告價格為準，訂購刷卡方案請與GAMA小編聯繫.</strong></p>
<h3>✅<strong><span style="color:#0000ff">線上小編 :</span></strong></h3>
<p><strong>https://lin.ee/Ym3jNGO</strong></p>
<h3><span style="color:#0000ff">✅<strong>專案內容 :</strong></span></h3>
<p><strong>1. 特斯拉車主全車指定GAMA隔熱紙方案，並完成線上刷卡預定車主.</strong></p>
<p><strong>1-1. 可享有優先排定施工時間和地點.</strong><br><strong>1-2. GAMA 早鳥方案配套，6選1.</strong></p>
<h3>✅<strong><span style="color:#0000ff">注意事項 :</span></strong></h3>
<p><strong>1. 本活動由臺灣柯美GAMA早鳥方案配套，折價優惠及活動產品均由臺灣柯美主辦提供.</strong></p>
<p><strong>2. GAMA隔熱紙預約專案須先完成線上刷卡預付金額，付款成功7天後，無法取消預約.(取消預約請聯絡官方客服)</strong></p>
<p><strong>3. 施工完成，填寫電子保卡後，會安排寄出贈品.</strong></p>
<p><strong>4. 本早鳥方案配套產品數量有限，產品送完為止.</strong></p>
<p><strong>5. 此方案訂購價格6000元，會在施工完成後、付款時，依照客人選擇的系列方案總價中扣除.</strong></p>
<p><strong>6.臺灣柯美股份有限公司保留以上活動內容修改之權益，並有權決定取消、終止、修改活動細項或暫停活動…等權利。敬請見諒!</strong></p>
<p><strong>7. 若因遇不可抗力因素，活動將有延後舉辦或取消可能.</strong></p>
<p><strong>8. 此活動入有任何其他未盡事宜，悉依主辦單位相關規定.</strong></p>
<p><strong>9. 主辦單位保留擴大、取消或終止該活動之全部或其中任何一部份並對規則作出修改之權利.</strong></p>
<p><strong>10. 活動如發生任何爭議修改，概以主辦單位之決定為準，無須事前通知.</strong></p>
<img src="/assets/images/tesla2026-model-s.png" alt="Tesla Model S 2026 專案" style="width:100%;height:auto">
<img src="/assets/images/tesla2026-model-3.png" alt="Tesla Model 3 2026 專案" style="width:100%;height:auto">
<img src="/assets/images/tesla2026-model-x.png" alt="Tesla Model X 2026 專案" style="width:100%;height:auto">
<img src="/assets/images/tesla2026-model-y.png" alt="Tesla Model Y 2026 專案" style="width:100%;height:auto">
<img src="/assets/images/tesla2026-gift1.jpg" alt="早鳥配套參考圖1" style="width:100%;height:auto">
<img src="/assets/images/tesla2026-gift2.jpg" alt="早鳥配套參考圖2" style="width:100%;height:auto">
<img src="/assets/images/tesla2026-cert1.jpg" alt="經銷商授權書1" style="width:100%;height:auto">
<img src="/assets/images/tesla2026-cert2.jpg" alt="經銷商授權書2" style="width:100%;height:auto">
<img src="/assets/images/tesla2026-gift3.jpg" alt="早鳥配套參考圖3" style="width:100%;height:auto">
<img src="/assets/images/tesla2026-gift4.jpg" alt="早鳥配套參考圖4" style="width:100%;height:auto">
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 5. n7
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'n7',
    name: '納智捷 n7 車款隔熱膜專案，線上預約送好禮。',
    image: '/assets/images/n7-main.jpg',
    price: 2000,
    salePrice: null,
    priceMax: null,
    status: 'in-stock',
    category: '隔熱紙',
    galleryImages: [
      '/assets/images/n7-main.jpg',
    ],
    descriptionHtml: `
<img src="/assets/images/n7-promo.jpg" alt="納智捷 n7 隔熱紙專案宣傳圖" style="width:100%;height:auto">
<h4><strong>親愛的 n7 車主，您期待已久的時刻終於來臨了！現在，透過安裝 GAMA 各系列隔熱紙，為您心愛的 n7 打造全新感受，讓您的愛車更時尚、更舒適，開車變得更加愜意 🌟</strong></h4>
<h4><strong>更令人振奮的是，現在購買 GAMA 隔熱紙不僅可以提升您車輛的品質，還可以獲得限量版 GAMA 眼鏡 🕶️ ！一次購物，兩份禮物，真是太划算了！</strong></h4>
<h4><strong>千萬別錯過這個限時機會，讓您的 n7 更完美！立即預約施工，享受驚喜加碼贈品！🚀</strong></h4>
<h4><strong>🎯 產品保固登錄注意事項：請在填寫數位保固資料時，務必上傳相關的消費明細或購買證明（例如發票收據），這樣才能確保您的產品保固生效。感謝您的合作和支持！</strong></h4>
<h4><strong>🎯 線上官網預約專屬優惠：我們的活動優惠僅適用於線上官網預約，請務必使用官方預約渠道以享受特別優惠。</strong></h4>
<img src="/assets/images/n7-desc1.jpg" alt="n7 隔熱紙方案說明1" style="width:100%;height:auto">
<img src="/assets/images/n7-desc2.jpg" alt="n7 隔熱紙方案說明2" style="width:100%;height:auto">
<h4><strong>如欲了解更多活動詳情，請查詢官方網站 ➡️ <a href="http://www.gama.tw/" style="color:#0000ff">www.gama.tw</a> 或聯繫我們的線上客服：<a href="https://lin.ee/aoNxmIv" style="color:#0000ff">https://lin.ee/aoNxmIv</a>。</strong></h4>
<h4><strong>您也可以透過 Line@ 與我們聯繫，Line@ID:@gamagroup。</strong><br><strong>感謝您對 GAMA 的支持，我們期待為您提供卓越的服務和產品！</strong></h4>
<h4><strong>#GAMA #GAMA隔熱紙 #納智捷n7 #優惠活動 #車窗隔熱 #納智捷n7車主首選 #納智捷n7汽車隔熱紙 #納智捷n7車主活動 #LUXGEN #n7 #LUXGEN n7</strong></h4>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 6. mg
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'mg',
    name: 'GAMA MG全系列隔熱紙 2026 線上預約方案',
    image: '/assets/images/mg-main.jpg',
    price: 6000,
    salePrice: null,
    priceMax: null,
    status: 'in-stock',
    category: '隔熱紙',
    galleryImages: [
      '/assets/images/mg-main.jpg',
    ],
    descriptionHtml: `
<h3><span style="color:#0000ff">✅<strong>早鳥預約專案 :</strong></span></h3>
<p><strong>2025 MG交車，GAMA線上預約，邀您一起領尊榮好禮！</strong></p>
<p><strong>GAMA 冰盾折價劵1000元</strong></p>
<h3><span style="color:#0000ff">✅<strong>活動日期 :</strong></span></h3>
<p><strong>2025開始，本專案價格依GAMA官網MG車主MG專案價公告價格為準，訂購刷卡方案請與GAMA小編聯繫.</strong></p>
<h3>✅<strong><span style="color:#0000ff">線上小編 :</span></strong></h3>
<p><strong>https://lin.ee/Ym3jNGO</strong></p>
<h3><span style="color:#0000ff">✅<strong>專案內容 :</strong></span></h3>
<p><strong>1. MG車主全車指定GAMA隔熱紙方案，並完成線上刷卡預定車主.</strong></p>
<p><strong>1-1. 可享有優先排定施工時間和地點.</strong><br><strong>1-2. GAMA 線上方案配套</strong></p>
<p><strong><span style="color:#ff6600">GAMA MG車主方案:</span></strong><br><strong><span style="color:#ff6600">GAMA 冰盾折價券1000元</span></strong></p>
<h3>✅<strong><span style="color:#0000ff">注意事項 :</span></strong></h3>
<p><strong>1. 本活動由臺灣柯美GAMA MG車主方案配套，折價優惠及活動產品均由臺灣柯美主辦提供.</strong></p>
<p><strong>2. GAMA隔熱紙預約專案須先完成線上刷卡預付金額，付款成功7天後，無法取消預約.(取消預約請聯絡官方客服)</strong></p>
<p><strong>3. 施工完成，填寫電子保卡後.</strong></p>
<p><strong>4. 此方案配套品數量有限，產品送完為止.</strong></p>
<p><strong>5. 此方案訂購價格6000元，會在施工完成後、付款時，依照客人選擇的系列方案總價中扣除.</strong></p>
<p><strong>6.臺灣柯美股份有限公司保留以上活動內容修改之權益，並有權決定取消、終止、修改活動細項或暫停活動…等權利。敬請見諒!</strong></p>
<p><strong>7. 若因遇不可抗力因素，活動將有延後舉辦或取消可能.</strong></p>
<p><strong>8. 此活動入有任何其他未盡事宜，悉依主辦單位相關規定.</strong></p>
<p><strong>9. 主辦單位保留擴大、取消或終止該活動之全部或其中任何一部份並對規則作出修改之權利.</strong></p>
<p><strong>10. 活動如發生任何爭議修改，概以主辦單位之決定為準，無須事前通知.</strong></p>
<p><strong>#GAMA MG專案 #MG隔熱紙方案 #電動車隔熱紙方案 #元宇宙TX隔熱紙 #隔熱紙推薦 #MG隔熱紙專案</strong></p>
<img src="/assets/images/mg-plan.jpg" alt="MG車主專案方案圖" style="width:100%;height:auto">
<img src="/assets/images/mg-cert.jpg" alt="GAMA 2023 經銷商授權書" style="width:100%;height:auto">
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 7. mg-tx
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'mg-tx',
    name: 'GAMA MG車款天窗TX系列售價',
    image: '/assets/images/mg-tx-main.jpg',
    price: 18000,
    salePrice: 15000,
    priceMax: null,
    status: 'in-stock',
    category: '隔熱紙',
    galleryImages: [
      '/assets/images/mg-tx-main.jpg',
    ],
    descriptionHtml: `
<h1>GAMA MG車款天窗TX系列售價</h1>
<img src="/assets/images/mg-tx-price.png" alt="GAMA MG車款天窗TX系列售價表" style="width:100%;height:auto">
<h4><strong>🎯 產品保固登錄注意事項：</strong>請在完工7天內填寫電子保固和通知GAMA官方客服為您審核，這樣才能確保您的產品保固正式生效，感謝您的合作和支持！</h4>
<h4><strong>🎯 線上官網預約專屬優惠：</strong>我們的活動優惠僅適用於線上官網預約，請務必使用官方預約渠道以享受特別優惠。</h4>
<h4><strong>🎯 舊隔熱紙拆除工資：</strong>如需拆除舊隔熱紙，我們提供專業服務，費用為NT$2,000元。</h4>
<h4>&nbsp;</h4>
<h4><strong>如欲了解更多活動詳情，請查詢官方網站 ➡️ <a href="http://www.gama.tw/" style="color:#0000ff">www.gama.tw</a> 或聯繫我們的線上客服：<a href="https://lin.ee/aoNxmIv" style="color:#0000ff">https://lin.ee/aoNxmIv</a></strong></h4>
<h4><strong>您也可以透過 Line@ 與我們聯繫，Line@ID:@gamagroup。</strong><br><strong>感謝您對 GAMA 的支持，我們期待為您提供卓越的服務和產品！</strong></h4>
<h4><strong>#GAMA #GAMA隔熱紙 #MG #優惠活動 #車窗隔熱 #MG車主首選 #MG汽車隔熱紙 #MG車主活動</strong></h4>
<img src="/assets/images/mg-tx-detail.jpg" alt="GAMA MG天窗TX系列詳細說明" style="width:100%;height:auto">
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 8. kia-ev6
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'kia-ev6',
    name: 'GAMA KIA EV6/EV9 全系列隔熱紙 2026 線上預約方案',
    image: '/assets/images/kia-main.jpg',
    price: 6000,
    salePrice: null,
    priceMax: null,
    status: 'in-stock',
    category: '隔熱紙',
    galleryImages: [
      '/assets/images/kia-main.jpg',
    ],
    descriptionHtml: `
<h3><span style="color:#0000ff">✅<strong>早鳥預約專案 :</strong></span></h3>
<p><strong>2025 KIA EV6/EV9交車，GAMA線上預約，邀您一起領尊榮好禮！</strong></p>
<p><strong>GAMA 冰盾折價劵1000元</strong></p>
<h3><span style="color:#0000ff">✅<strong>活動日期 :</strong></span></h3>
<p><strong>2025開始，本專案價格依GAMA官網KIA EV6/EV9車主KIA EV6/EV9專案價公告價格為準，訂購刷卡方案請與GAMA小編聯繫.</strong></p>
<h3>✅<strong><span style="color:#0000ff">線上小編 :</span></strong></h3>
<p><strong>https://lin.ee/Ym3jNGO</strong></p>
<h3><span style="color:#0000ff">✅<strong>專案內容 :</strong></span></h3>
<p><strong>1. KIA EV6/EV9車主全車指定GAMA隔熱紙方案，並完成線上刷卡預定車主.</strong></p>
<p><strong>1-1. 可享有優先排定施工時間和地點.</strong><br><strong>1-2. GAMA 線上方案配套</strong></p>
<p><strong><span style="color:#ff6600">GAMA KIA EV6/EV9車主方案:</span></strong><br><strong><span style="color:#ff6600">GAMA 冰盾折價券1000元</span></strong></p>
<h3>✅<strong><span style="color:#0000ff">注意事項 :</span></strong></h3>
<p><strong>1. 本活動由臺灣柯美GAMA KIA EV6/EV9車主方案配套，折價優惠及活動產品均由臺灣柯美主辦提供.</strong></p>
<p><strong>2. GAMA隔熱紙預約專案須先完成線上刷卡預付金額，付款成功7天後，無法取消預約.(取消預約請聯絡官方客服)</strong></p>
<p><strong>3. 施工完成，填寫電子保卡後.</strong></p>
<p><strong>4. 此方案配套品數量有限，產品送完為止.</strong></p>
<p><strong>5. 此方案訂購價格6000元，會在施工完成後、付款時，依照客人選擇的系列方案總價中扣除.</strong></p>
<p><strong>6.臺灣柯美股份有限公司保留以上活動內容修改之權益，並有權決定取消、終止、修改活動細項或暫停活動…等權利。敬請見諒!</strong></p>
<p><strong>7. 若因遇不可抗力因素，活動將有延後舉辦或取消可能.</strong></p>
<p><strong>8. 此活動入有任何其他未盡事宜，悉依主辦單位相關規定.</strong></p>
<p><strong>9. 主辦單位保留擴大、取消或終止該活動之全部或其中任何一部份並對規則作出修改之權利.</strong></p>
<p><strong>10. 活動如發生任何爭議修改，概以主辦單位之決定為準，無須事前通知.</strong></p>
<p><strong>#GAMA KIA EV6/EV9專案 #KIA EV6/EV9隔熱紙方案 #電動車隔熱紙方案 #元宇宙TX隔熱紙 #隔熱紙推薦 #KIA EV6/EV9隔熱紙專案</strong></p>
<img src="/assets/images/kia-plan.jpg" alt="KIA EV6/EV9 車主專案" style="width:100%;height:auto">
<img src="/assets/images/kia-cert.jpg" alt="GAMA 2023 經銷商授權書" style="width:100%;height:auto">
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 9. ice-shield-front
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'ice-shield-front',
    name: 'GAMA 冰盾前檔外貼隔熱 線上預約',
    image: '/assets/images/iceshield-main.png',
    price: 13000,
    salePrice: null,
    priceMax: 15000,
    status: 'in-stock',
    category: '玻璃外貼膜',
    galleryImages: [
      '/assets/images/iceshield-main.png',
    ],
    descriptionHtml: `
<img src="/assets/images/iceshield-s6spec.png" alt="產品規格" style="width:100%;height:auto">
<p><strong>*注意*</strong><br>外貼膜產品為消耗品，會因環境、氣候、使用者駕駛行為以及其他外在影響，而影響產品使用時效，一般情況下皆可達到1年以上使用期。</p>
<h5><strong>冰盾超跑外貼膜S6說明</strong></h5>
<p><strong>GAMA冰盾外貼膜S6是具有隔熱及防爆玻璃的外貼防護罩，它具有吸收極高的衝擊力特性，可以有效阻止在高速行駛下石子鈍器飛濺而引起的擋風玻璃破裂，提高車内人員的行駛安全！</strong></p>
<p><strong>GAMA冰盾外貼膜S6的表面硬塗層具有超强的防刮性能，能夠有效降低雨刷等物體對它磨損傷害，同時防止路邊危險物品衝擊造成的刮傷！</strong></p>
<p><strong>特別說明此產品屬於消耗產品，表面防刮效果會隨使用方式、雨刷使用、化學藥劑沾黏及天候狀況自然衰退。</strong></p>
<p><strong>建議可搭配使用GAMA翠光防護乳保養延長冰盾外貼膜的產品使用壽命。</strong></p>
<p><strong>GAMA冰盾外貼防爆膜非防彈膜，因此不保證車輛在跟車、競速、賽道、超車等情況下完全不會有任何破損.</strong></p>
<h5><strong>產品定價: NT 2萬元整</strong></h5>
<h5><strong>GAMA冰盾超跑玻璃盾甲數據 (S6)</strong></h5>
<p><strong>產品型號: 冰盾 S6</strong><br><strong>整支規格: 1.22m x 30m</strong><br><strong>單車規格: 1.22m x 1.6m</strong><br><strong>產品材質：柔性耐候PET</strong><br><strong>產品施工: 四向收縮</strong><br><strong>產品厚度: 6MIL</strong><br><strong>塗層硬度: 7H</strong><br><strong>產品隔熱: 95%</strong><br><strong>產品透光: 75%</strong><br><strong>隔熱效果: 熱焦耳BTU從2197降到35.6</strong></p>
<h5><strong>產品特色:</strong></h5>
<p><strong>衝擊防護：有效抵抗外力衝擊</strong><br><strong>視野清晰：炫光降低率高達5%</strong><br><strong>鍍膜效果：表面有鍍膜級撥水效果</strong><br><strong>提升耐用：抗斷裂強度100pounds/inch</strong></p>
<h5><strong>冰盾超跑外貼膜S6T說明</strong></h5>
<p><strong>產品型號: 冰盾 S6T</strong><br><strong>整支規格: 1.22m x 30m</strong><br><strong>單車規格: 1.22m x 1.6m</strong><br><strong>產品厚度: 6MIL</strong><br><strong>塗層硬度: 7H</strong><br><strong>產品隔熱: 95%</strong><br><strong>產品透光: 90%</strong><br><strong>隔熱效果: 熱焦耳BTU從2197降到35.6</strong></p>
<img src="/assets/images/iceshield-s6feature.png" alt="前檔冰盾外貼隔熱特性" style="width:100%;height:auto">
<img src="/assets/images/iceshield-feature2.jpg" alt="冰盾特性2" style="width:100%;height:auto">
<img src="/assets/images/iceshield-feature3.jpg" alt="冰盾特性3" style="width:100%;height:auto">
<h3>✅<strong>注意事項 :</strong></h3>
<p><strong>1. 本活動由臺灣柯美GAMA線上方案配套，折價優惠及活動產品均由臺灣柯美主辦提供.</strong></p>
<p><strong>2. GAMA隔熱紙預約專案須先完成線上刷卡金額，付款成功7天後，無法取消預約.(取消預約請聯絡官方客服)</strong></p>
<p><strong>3. 施工完成，填寫電子保卡後，會安排寄出贈品.</strong></p>
<p><strong>4.臺灣柯美股份有限公司保留以上活動內容修改之權益，並有權決定取消、終止、修改活動細項或暫停活動…等權利。敬請見諒!</strong></p>
<p><strong>5. 若因遇不可抗力因素，活動將有延後舉辦或取消可能.</strong></p>
<p><strong>6. 此活動入有任何其他未盡事宜，悉依主辦單位相關規定.</strong></p>
<p><strong>7. 主辦單位保留擴大、取消或終止該活動之全部或其中任何一部份並對規則作出修改之權利.</strong></p>
<p><strong>8. 活動如發生任何爭議修改，概以主辦單位之決定為準，無須事前通知.</strong></p>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 10. ice-shield-sunroof
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'ice-shield-sunroof',
    name: 'GAMA 冰盾天窗外貼隔熱 線上預約',
    image: '/assets/images/iceshield-sunroof-main.jpg',
    price: 4000,
    salePrice: null,
    priceMax: 11000,
    status: 'in-stock',
    category: '玻璃外貼膜',
    galleryImages: [
      '/assets/images/iceshield-sunroof-main.jpg',
    ],
    descriptionHtml: `
<img src="/assets/images/iceshield-sunroof-spec1.jpg" alt="產品規格1" style="width:100%;height:auto">
<img src="/assets/images/iceshield-sunroof-spec2.jpg" alt="產品規格2" style="width:100%;height:auto">
<img src="/assets/images/iceshield-sunroof-spec3.jpg" alt="產品規格3" style="width:100%;height:auto">
<p><strong>*注意*</strong><br>外貼膜產品為消耗品，會因環境、氣候、使用者駕駛行為以及其他外在影響，而影響產品使用時效，一般情況下皆可達到1年以上使用期。</p>
<h3><strong>TPU S7 冰盾隔熱盾甲</strong></h3>
<p><strong>產品：GAMA冰盾天窗隔熱外貼膜<br>產品材質：TPU材質<br>產品規格：1.52米*15米<br>產品顏色：淺藍/淺黑<br>產品厚度: 7MIL<br>產品性能：紅外線99 % 紫外線99% 透視率75%<br>產品功能：高隔熱 超強防爆 超強抗腐 超強抗黃變持久耐用 雙塗層 熱修復 增亮 抗污 抗寒</strong></p>
<h5><strong>產品特色</strong></h5>
<p><strong>衝擊防護：有效抵抗外力衝擊<br>視野清晰：炫光降低率高達5%<br>鍍膜效果：表面有鍍膜級撥水效果<br>提升耐用：抗斷裂強度100pounds/inch</strong></p>
<h5><strong>耐磨說明：</strong></h5>
<p><strong>-)使用1cm小碎石進行模擬測試將冰盾貼在玻璃上並垂直固定，距離40cm的距離下使用壓縮空氣衝擊，衝擊質量為100公克、直徑為3.2至4.8mm的撞擊下，在玻璃冰盾的保護下玻璃表面幾乎毫無損傷！<br>-)本產品冰盾保護膜經過水與沙的混合狀態下進行10000次的往返測試無嚴重刮痕現象.<br>*注意*<br>外貼膜產品為消耗品，會因環境、氣候、使用者駕駛行為以及其他外在影響，而影響產品使用時效，一般情況下皆可達到1年以上使用期。</strong></p>
<img src="/assets/images/iceshield-sunroof-main.jpg" alt="冰盾外貼隔熱特性" style="width:100%;height:auto">
<img src="/assets/images/iceshield-sunroof-feature.jpg" alt="冰盾特性說明" style="width:100%;height:auto">
<h3>✅<strong>注意事項 :</strong></h3>
<p><strong>1. 本活動由臺灣柯美GAMA線上方案配套，折價優惠及活動產品均由臺灣柯美主辦提供.</strong></p>
<p><strong>2. GAMA隔熱紙預約專案須先完成線上刷卡金額，付款成功7天後，無法取消預約.(取消預約請聯絡官方客服)</strong></p>
<p><strong>3. 施工完成，填寫電子保卡後，會安排寄出贈品.</strong></p>
<p><strong>4.臺灣柯美股份有限公司保留以上活動內容修改之權益，並有權決定取消、終止、修改活動細項或暫停活動…等權利。敬請見諒!</strong></p>
<p><strong>5. 若因遇不可抗力因素，活動將有延後舉辦或取消可能.</strong></p>
<p><strong>6. 此活動入有任何其他未盡事宜，悉依主辦單位相關規定.</strong></p>
<p><strong>7. 主辦單位保留擴大、取消或終止該活動之全部或其中任何一部份並對規則作出修改之權利.</strong></p>
<p><strong>8. 活動如發生任何爭議修改，概以主辦單位之決定為準，無須事前通知.</strong></p>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 11. ppf-s10
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'ppf-s10',
    name: 'GAMA PPF S10 "犀牛皮" 車體包膜(預約施工)',
    image: '/assets/images/ppf-main.png',
    price: 10000,
    salePrice: null,
    priceMax: null,
    status: 'in-stock',
    category: '車漆保護膜',
    galleryImages: [
      '/assets/images/ppf-main.png',
    ],
    descriptionHtml: `
<h3><strong>GAMA PPF S10 車體包膜</strong></h3>
<p>頂級GAMA 車體保護膜PPF 是一種特殊配方的漆面保護膜，臺灣PPF包膜一般俗稱犀牛皮。GAMA車體保護膜是用高性能壓敏膠、超透明 TPU 膜和獨特的自修復塗層組成，可有效增加愛車車漆亮度及保護汽車漆面的完整性，避免愛車汽車漆面受石屑或其他它外力磨損所造成的有害影響。頂級PPF翠光車漆保護膜- PREMIUM PAINT PROTECTION FILM跟一般的鍍膜有所不同，PPF (Paint Protection Film) 有一層透明的實物保護膜，厚度更是傳統鍍膜的50-70 倍，能有效地保護愛車車漆，並防止如高速公路的碎石撞擊的物理傷害，是愛車人士必選的車體保護膜。</p>
<img src="/assets/images/ppf-product1.jpg" alt="PPF產品" style="width:100%;height:auto">
<h3><strong>產品特色:</strong></h3>
<p>產品均採用聚及酯型TPU粒子，具有更優異光學性能、抗黃、拉伸等性能。</p>
<p>1. 不發黃的TPU基材，每一米膜，皆是聚及脂型的TPU材料，長效防止黃變產生，保證您的貼膜體驗。<br>
2. 劃痕自動修復它具有直觀的自動修復表現，洗車的劃痕、太陽炫紋等細微劃痕都可以遇熱自動修復，回彈如初。<br>
3. 抗汙抗腐蝕先進的技術塗層，能夠抵禦各種酸雨、蟲屍、樹膠等污染，持久保護原廠漆面<br>
4. 提高車漆亮度我們的亮光漆面膜，通過專業儀器的檢測，膜表面光澤度高達94，讓您找回新車的感覺。</p>
<h3><strong>產品結構：</strong></h3>
<img src="/assets/images/ppf-structure.jpg" alt="PPF產品結構" style="width:100%;height:auto">
<h3><strong>GAMA 車體包膜主要特徵：</strong></h3>
<ol>
  <li><strong>出色的光學清晰度</strong></li>
  <li><strong>優異的抗污性</strong></li>
  <li><strong>自然復原特性</strong></li>
  <li><strong>超高疏水特性</strong></li>
  <li><strong>超高效抗黃變</strong></li>
  <li><strong>優異的耐化學性</strong></li>
  <li><strong>易於安裝在曲面上</strong></li>
</ol>
<img src="/assets/images/ppf-features.jpg" alt="PPF特徵" style="width:100%;height:auto">
<img src="/assets/images/ppf-promo.jpg" alt="PPF宣傳" style="width:100%;height:auto">
<img src="/assets/images/ppf-banner.jpg" alt="PPF橫幅" style="width:100%;height:auto">
<h3><strong>車體包膜好處</strong></h3>
<p><strong>1. 保護烤漆免於酸雨的侵蝕:</strong></p>
<p><strong>工業化的世界酸雨對板金的傷害是極大的，透過包膜可以保護烤漆免於酸雨的侵蝕，延長鈑金壽命。</strong></p>
<img src="/assets/images/ppf-benefit1.jpg" alt="酸雨防護" style="width:100%;height:auto">
<p><strong>2. 保養方便免打臘：</strong></p>
<p><strong>汽車打蠟會漸漸磨蝕烤漆，長期累積下來也是一筆可觀的費用，只要洗車不用打蠟方便省錢又省時。</strong></p>
<img src="/assets/images/ppf-benefit2.jpg" alt="免打臘" style="width:100%;height:auto">
<p><strong>3. 防沙、跳石、柏油、樹液、蟲屍、鳥屎、酸雨、工業落塵的傷害：</strong></p>
<p><strong>包膜有效隔絕外界物質對車體鈑金直接的傷害。</strong></p>
<img src="/assets/images/ppf-benefit3.jpg" alt="防跳石" style="width:100%;height:auto">
<p><strong>4. 重要部位的保護：</strong></p>
<p><strong>引擎蓋、後照鏡、迎賓踏板、後行李箱等…是最常刮傷的地方，透過包膜可有效保護車體。</strong></p>
<img src="/assets/images/ppf-benefit4.jpg" alt="重要部位保護" style="width:100%;height:auto">
<p><strong>5. 變色快速不傷烤漆：</strong></p>
<p><strong>看膩了愛車隨時可換新顏色，施工及移除方便，特殊的膠膜設計不傷烤漆，監理單位行照改色只要400元。</strong></p>
<img src="/assets/images/ppf-benefit5.jpg" alt="變色包膜" style="width:100%;height:auto">
<p><strong>6. 保持汽車的價值：</strong></p>
<p><strong>開了五年的車，移除包膜鈑金如新，降低車輛折舊。</strong></p>
<img src="/assets/images/ppf-benefit6.jpg" alt="保持車值" style="width:100%;height:auto">
<p><strong>7. 計程車變色經濟選擇：</strong></p>
<p><strong>現在的計程車都是採用烤漆，要賣掉時需要再花一次錢烤漆改色，但烤漆過的鈑金效果不佳失去價值，並且花兩次的鈑金費用。採用車體包膜改色，花一次錢又可保護鈑金，賣車時只要移除膠膜即可，是更有效率且經濟的選擇。</strong></p>
<img src="/assets/images/ppf-benefit7.jpg" alt="計程車包膜" style="width:100%;height:auto">
<img src="/assets/images/ppf-types.jpg" alt="包膜種類" style="width:100%;height:auto">
<img src="/assets/images/ppf-types2.jpg" alt="PPF自體修復膜" style="width:100%;height:auto">
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 12. water-coating
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'water-coating',
    name: '紫爆 GAMA 翠光車漆保護水鍍膜(3瓶免運費)',
    image: '/assets/images/water-coating-main.jpg',
    price: 399,
    salePrice: 350,
    priceMax: null,
    status: 'in-stock',
    category: '美容',
    galleryImages: [
      '/assets/images/water-coating-main.jpg',
    ],
    descriptionHtml: `
<img src="/assets/images/water-coating-intro1.jpg" alt="水鍍膜介紹" style="width:100%;height:auto">
<p><strong>水鍍膜</strong></p>
<p><strong>* 氟素樹脂 (PTFE)</strong><br>
<strong>又俗稱為鐵福龍 (Teflon) ，也就是常用於不沾鍋內面的材質。</strong><br>
<strong>可以在汽車外殼形成約0.2微米的保護層，產生光澤感，也避免烤漆被刮傷或產生細小刮痕。</strong><br>
<strong>鐵氟龍本身不容易跟車漆咬合，鍍膜比較容易脫落，若鍍膜劑僅含此單一成分（如：氟素水）效果僅能維持數個月到半年左右。</strong></p>
<p><strong>* 矽氧化合物</strong><br>
<strong>也就是玻璃的主要成分，分子細小，可以和車漆直接產生鍵結，在汽車表面形成排水層，避免灰塵、柏油等髒污附著。</strong></p>
<img src="/assets/images/water-coating-intro2.jpg" alt="水鍍膜效果" style="width:100%;height:auto">
<p><strong>＃非常適合做快速烤漆保養的鍍膜產品,可溫和清潔微臟汙的烤漆,並有卓越的防水功能。</strong><br>
<strong>＃可作為鍍膜後最佳保養維護劑。</strong><br>
<strong>＃超撥水鍍膜可提升烤漆的亮麗感,賦柔順的觸感且閃爍著透亮的光彩。</strong><br>
<strong>＃最簡單快速的操作方法,不用到任一塊布,只要透過高壓水槍,即可完成全車鍍膜維護。</strong></p>
<p><strong>廣義來說可將鍍膜分為兩大種類：</strong></p>
<p><strong>【硬鍍膜】與【水鍍膜】，而狹義上硬鍍膜又能再細分為「樹脂類鍍膜」、「氟素類鍍膜」、「類玻璃纖維素鍍膜」、「石英鍍膜」等四種。</strong></p>
<img src="/assets/images/water-coating-hard.png" alt="硬鍍膜種類比較" style="width:100%;height:auto">
<img src="/assets/images/water-coating-compare.jpg" alt="水鍍膜優缺點" style="width:100%;height:auto">
<table>
  <tbody>
    <tr><td colspan="2"><strong>水鍍膜特性</strong></td></tr>
    <tr><td><strong>優點</strong></td><td>費用便宜可增加烤漆光澤、具有良好撥水效果、使用方便快速、使用後不惹塵、水不易附著</td></tr>
    <tr><td><strong>缺點</strong></td><td>時效性短、不具硬度特性、不具耐磨特性</td></tr>
  </tbody>
</table>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 13. wheel-cleaner
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'wheel-cleaner',
    name: '紫爆 GAMA 鋼圈專用鐵粉清潔劑(3瓶免運費)',
    image: '/assets/images/wheel-cleaner-main.jpg',
    price: 399,
    salePrice: 350,
    priceMax: null,
    status: 'in-stock',
    category: '美容',
    galleryImages: [
      '/assets/images/wheel-cleaner-main.jpg',
    ],
    descriptionHtml: `
<p><span style="color:#0000ff"><strong>紫爆 GAMA 鋼圈專用鐵粉清除劑產品特點</strong></span></p>
<p>強效去除鋼圈鐵粉及煞車鐵粉，反應迅速且不傷輪圈，紫爆效應產生後，即可用強力水柱清洗，對頑固鐵粉、剎車粉塵、輪圈髒汙等都可快速溶解、一沖即淨!</p>
<p>※瞬間產生紫爆效應，強力分解鐵粉髒污<br>
※搭配高壓水柱清潔，頑固髒污全部Out<br>
※即噴速效清潔力強，可搭配洗車泡沫使用<br>
※鋼圈部位皆可使用，愛車去污安全又放心</p>
<img src="/assets/images/wheel-cleaner-desc.jpg" alt="鐵粉清除劑" style="width:100%;height:auto">
<p><span style="color:#0000ff"><strong>GAMA鐵粉清除劑使用方法</strong></span></p>
<p>鋼圈乾燥時可直接噴灑，靜置1-3分鐘產生紫色變化後，立即用高壓水柱沖洗乾淨並搭配洗車泡沫清洗，可徹底清潔輪圈表面，讓鋼圈碟盤光亮如新。<br>
※本藥劑不能在鑄鐵鋼圈或鑄鐵零件上停留太久至乾枯，避免反應過度侵蝕鑄鐵表面。</p>
<p><span style="color:#0000ff"><strong>鋼圈專用</strong></span></p>
<p>適用範圍：輪圈、碟盤<br>
主要成分：精鍊水、鐵銹氧化劑、變色指示劑、介面活性劑<br>
容量：750ml<br>
製造日期：詳如罐底<br>
產地：臺灣TAIWAN</p>
<p><span style="color:#0000ff"><strong>注意事項：</strong></span><br>
※請勿放置於兒童易拿取處，嚴禁食用！<br>
※切勿直接對人及動物嬉戲噴灑。<br>
※使用時請配戴口罩，氣味會導致呼吸系統的不適。<br>
※使用時請配戴手套，直接接觸皮膚可能會產生灼傷過敏等現象。<br>
※若不慎接觸時，請用大量清水沖洗，如果無改善請即刻就醫。<br>
※請先小區域測試使用，確認無不良反應後再做大面積施工。</p>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 14. paint-cleaner
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'paint-cleaner',
    name: 'GAMA 紫爆車漆專用鐵粉清潔劑(3瓶免運費)',
    image: '/assets/images/paint-cleaner-main.jpg',
    price: 399,
    salePrice: 350,
    priceMax: null,
    status: 'in-stock',
    category: '美容',
    galleryImages: [
      '/assets/images/paint-cleaner-main.jpg',
    ],
    descriptionHtml: `
<p><strong>翠光GAMA車漆鐵粉清除劑產品特點</strong></p>
<p>強效去除輪圈鐵粉及煞車鐵粉，反應迅速且不傷輪圈，紫爆效應產生後，即可用強力水柱清洗，對頑固鐵粉、剎車粉塵、輪圈髒汙等都可快速溶解、車身、一沖即淨!<br>
※瞬間產生紫爆效應，強力分解鐵粉髒污<br>
※搭配高壓水柱清潔，頑固髒污全部Out<br>
※即噴速效清潔力強，可搭配洗車泡沫使用<br>
※鋼圈部位皆可使用，愛車去污安全又放心</p>
<p><strong>GAMA鐵粉清除劑使用方法</strong></p>
<p>車身乾燥時可直接噴灑，靜置1-3分鐘產生紫色變化後，立即用高壓水柱沖洗乾淨並搭配洗車泡沫清洗，可徹底清潔車身表面，讓車身光亮如新。<br>
※本藥劑不能在鑄鐵零件上停留太久至乾枯，避免反應過度侵蝕鑄鐵表面。</p>
<p><strong>車身專用</strong></p>
<p>適用範圍：車身<br>
主要成分：精鍊水、鐵銹氧化劑、變色指示劑、介面活性劑<br>
容量：750ml<br>
製造日期：詳如罐底<br>
產地：臺灣TAIWAN</p>
<p><strong>注意事項：</strong><br>
※請勿放置於兒童易拿取處，嚴禁食用！<br>
※切勿直接對人及動物嬉戲噴灑。<br>
※使用時請配戴口罩，氣味會導致呼吸系統的不適。<br>
※使用時請配戴手套，直接接觸皮膚可能會產生灼傷過敏等現象。<br>
※若不慎接觸時，請用大量清水沖洗，如果無改善請即刻就醫。<br>
※請先小區域測試使用，確認無不良反應後再做大面積施工。</p>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 15. glass-coating
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'glass-coating',
    name: 'GAMA 頂級玻璃鍍膜',
    image: '/assets/images/reservation-k5.webp',
    price: 550,
    salePrice: 300,
    priceMax: null,
    status: 'in-stock',
    category: '美容',
    galleryImages: [
      '/assets/images/reservation-k5.webp',
    ],
    descriptionHtml: `
<h3><strong>GAMA 頂級玻璃鍍膜</strong></h3>
<p>GAMA 頂級玻璃鍍膜專為汽車玻璃設計，提供超撥水效果，讓雨水迅速滑離玻璃表面，提升行車視野清晰度與安全性。</p>
<p><strong>產品特色：</strong><br>
※超強撥水效果，雨天行車更安全<br>
※有效防止水垢、油膜、污垢附著<br>
※提升夜間行車能見度<br>
※操作簡便，DIY輕鬆完成<br>
※適用於各類車型玻璃</p>
<p><strong>使用方法：</strong><br>
1. 先清潔玻璃表面，確保乾燥無塵<br>
2. 均勻噴灑或塗抹於玻璃上<br>
3. 靜置片刻後用乾淨布巾擦拭均勻<br>
4. 完成後即可感受超強撥水效果</p>
<p><strong>注意事項：</strong><br>
※請勿放置於兒童易拿取處<br>
※避免接觸眼睛，若不慎接觸請立即用清水沖洗<br>
※存放於陰涼乾燥處</p>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 16. air-filter
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'air-filter',
    name: 'GAMA 特斯拉 Model Y/3 空氣濾網',
    image: '/assets/images/airfilter-main.jpg',
    price: 1000,
    salePrice: 750,
    priceMax: null,
    status: 'in-stock',
    category: '配件',
    galleryImages: [
      '/assets/images/airfilter-main.jpg',
      '/assets/images/airfilter-06.jpg',
      '/assets/images/airfilter-05.jpg',
      '/assets/images/airfilter-04.jpg',
      '/assets/images/airfilter-03.jpg',
      '/assets/images/airfilter-02.jpg',
      '/assets/images/airfilter-01.jpg',
    ],
    descriptionHtml: `
<h2><strong>產品品牌: GAMA HEPA 活性碳 特斯拉專用濾網</strong></h2>
<h2><strong>型　　號: Tesla Model 3/Y</strong></h2>
<h2><strong>用　　途: 空氣過濾</strong></h2>
<h2><strong>類　　型: 高效</strong></h2>
<h2><strong>編　　織: 平紋</strong></h2>
<h2><strong>單絲直徑: 35 (mm)</strong></h2>
<h2><strong>產品尺寸: 244*142*28 (mm)</strong></h2>
<h2><strong>適用範圍: 空氣淨化</strong></h2>
<hr>
<h3>白色面的 HEPA13級濾紙過濾層</h3>
<h3>對於空氣中PM2.5的顆粒物有著99.5%的吸附效率，可以有效去除甲醛，異味，吸附煙味，也具備抗菌抗病毒的功能，白色的濾芯沒有加膠線，降低了空氣阻力，有間隔更利於將空氣過濾的通暢度。</h3>
<img src="/assets/images/airfilter-06.jpg" alt="HEPA濾網" style="width:100%;height:auto">
<img src="/assets/images/airfilter-04.jpg" alt="活性碳濾網" style="width:100%;height:auto">
<h3>採用優質煤柱活性碳層進行物理吸收及化學分解，活性炭顆粒是採用1100碘值的碳，空氣淨化率可達93%以上。建議可以安裝活性炭那一面在進風面。在側面也有增加了密封海綿，以防止漏氣。</h3>
<img src="/assets/images/airfilter-01.jpg" alt="空氣濾網1" style="width:100%;height:auto">
<img src="/assets/images/airfilter-02.jpg" alt="空氣濾網2" style="width:100%;height:auto">
<img src="/assets/images/airfilter-03.jpg" alt="空氣濾網3" style="width:100%;height:auto">
<img src="/assets/images/airfilter-05.jpg" alt="空氣濾網4" style="width:100%;height:auto">
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 17. sunshade
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'sunshade',
    name: 'GAMA 特斯拉 Model Y "天窗冰盾遮陽簾"',
    image: '/assets/images/sunshade-main.jpg',
    price: 11000,
    salePrice: 8500,
    priceMax: null,
    status: 'in-stock',
    category: '配件',
    galleryImages: [
      '/assets/images/sunshade-main.jpg',
      '/assets/images/sunshade-3.jpg',
      '/assets/images/sunshade-intro1.jpg',
      '/assets/images/sunshade-intro2.jpg',
    ],
    descriptionHtml: `
<h3><strong>產品名稱: 天窗冰盾遮陽簾</strong></h3>
<h3><strong>品　　牌: GAMA</strong></h3>
<h3><strong>適用車款: 特斯拉 Tesla Model Y</strong></h3>
<h3><strong>產品型式: 崁入式</strong></h3>
<h3><strong>適用部位: 天窗</strong></h3>
<h3><strong>產品顏色: 純色</strong></h3>
<h3><strong>產品風格: 簡約風格</strong></h3>
<h3><strong>寄送包裝: 箱裝</strong></h3>
<p><strong>*購買此產品者為自行安裝，如需施工單位協助安裝，需另外支付施工費用1500元</strong><br>
<strong>*預約安裝請加入搜尋Line ID: <a href="https://lin.ee/aoNxmIv" style="color:#0000ff">@gamagroup</a></strong></p>
<hr>
<img src="/assets/images/sunshade-3.jpg" alt="天窗遮陽簾產品" style="width:100%;height:auto">
<img src="/assets/images/sunshade-intro1.jpg" alt="天窗遮陽簾介紹1" style="width:100%;height:auto">
<img src="/assets/images/sunshade-intro2.jpg" alt="天窗遮陽簾介紹2" style="width:100%;height:auto">
<img src="/assets/images/sunshade-intro3.jpg" alt="天窗遮陽簾介紹3" style="width:100%;height:auto">
<img src="/assets/images/sunshade-detail2.jpg" alt="細節1" style="width:100%;height:auto">
<img src="/assets/images/sunshade-detail1.jpg" alt="細節2" style="width:100%;height:auto">
<img src="/assets/images/sunshade-detail3.jpg" alt="細節3" style="width:100%;height:auto">
<img src="/assets/images/sunshade-detail4.jpg" alt="細節4" style="width:100%;height:auto">
<img src="/assets/images/sunshade-detail5.jpg" alt="遮陽簾全圖" style="width:100%;height:auto">
<img src="/assets/images/sunshade-banner.jpg" alt="冰盾遮陽簾橫幅" style="width:100%;height:auto">
<img src="/assets/images/sunshade-install1.jpg" alt="安裝說明1" style="width:100%;height:auto">
<img src="/assets/images/sunshade-install2.jpg" alt="安裝說明2" style="width:100%;height:auto">
<img src="/assets/images/sunshade-install3.jpg" alt="安裝說明3" style="width:100%;height:auto">
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 18. t500
  // ─────────────────────────────────────────────────────────────
  {
    slug: 't500',
    name: 'GAMA救車電池 T500 GAMA電池 GAMA 緊急啟動電源',
    image: '/assets/images/tw-11134207-7r98w-lv437um7fapk07-600x600.jpg',
    price: 3900,
    salePrice: 3400,
    priceMax: null,
    status: 'in-stock',
    category: '救援電池',
    galleryImages: [
      '/assets/images/tw-11134207-7r98w-lv437um7fapk07-600x600.jpg',
      '/assets/images/tw-11134207-7r98p-lv437um7i3ugb6-600x600.jpg',
      '/assets/images/tw-11134207-7r98x-lv437um7gpa03b-600x600.jpg',
    ],
    descriptionHtml: `
<p><strong>GAMA 救車電池 T500</strong></p>
<p>品牌: GAMA</p>
<p>型號: T500</p>
<p>標頭: 緊急啟動電源</p>
<p>電壓: 12V</p>
<p>容量: 14Ah</p>
<p>尺寸: 長17.5 X 寬17 X 高14.5</p>
<p>重量: 4.5KG</p>
<p>產地: 臺灣</p>
<p>顏色: 黑色、紅色、藍色</p>
<p>銅線規格: 14m²（鍍錫）</p>
<p><strong>GAMA 產品保證</strong></p>
<p>- 保固範圍: 新品瑕疵</p>
<p>- 保固來源: 原廠保固</p>
<p>- 保固期限: 正常使用下保固六個月</p>
<p>顧客諮詢服務中心: 本公司客服中心</p>
<p><strong>GAMA 超強啟動力</strong></p>
<p>100% 啟動 12V 汽油車，堆高機，12V 發動機，大型汽車</p>
<p><strong>GAMA 汽車救援使用方法</strong></p>
<p>1. 按鈕確認電瓶電壓大於 12.6V</p>
<p>2. 如果電壓不夠，請先充電</p>
<p>3. 打開引擎蓋確認車子的正極 + 及負極 -</p>
<p>4. 先把紅色夾子夾上汽車電池的正極</p>
<p>5. 再將黑色夾子夾上汽車電池的負極</p>
<p>6. 回到車子發動車子</p>
<p>7. 引擎發動後再取下夾子</p>
<p>8. 先移除黑色的夾子</p>
<p>9. 再移除紅色的夾子</p>
<p><strong>GAMA 充電器使用方式</strong></p>
<p>1. 有使用過救車組就必須充電</p>
<p>2. 電池特性會自行放電，平常備用時，每3個月至少補充電一次，充電時電池電壓顯示至少到 15V ± 0.1，當電池充飽可以多充 3-5 小時，不可忘記拔除插頭，否則會損壞充電器與救車組電池</p>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 19. t400
  // ─────────────────────────────────────────────────────────────
  {
    slug: 't400',
    name: 'GAMA救車電池T400 GAMA電池 GAMA緊急啟動電源',
    image: '/assets/images/tw-11134207-7r98w-lv437um7b3082c-600x600.jpg',
    price: 3200,
    salePrice: 2700,
    priceMax: null,
    status: 'in-stock',
    category: '救援電池',
    galleryImages: [
      '/assets/images/tw-11134207-7r98w-lv437um7b3082c-600x600.jpg',
      '/assets/images/tw-11134207-7r98o-lv437umra9rs31-600x600.jpg',
      '/assets/images/tw-11134207-7r98v-lv437umra97t62-600x600.jpg',
    ],
    descriptionHtml: `
<p><strong>GAMA 救車電池 T400</strong></p>
<p>品牌: GAMA</p>
<p>型號: T400</p>
<p>標頭: 緊急啟動電源</p>
<p>電壓: 12V</p>
<p>容量: 8.5Ah</p>
<p>尺寸: 長17.5 X 寬13.5 X 高14.5</p>
<p>重量: 3.2KG</p>
<p>產地: 臺灣</p>
<p>顏色: 黑色、紅色、藍色</p>
<p>使用方法連結: <a href="https://www.youtube.com/watch?v=JAJXVC5QnE4" target="_blank" rel="noopener noreferrer">YouTube 教學影片</a></p>
<p><strong>GAMA 產品保證</strong></p>
<p>- 保固範圍: 新品瑕疵</p>
<p>- 保固來源: 原廠保固</p>
<p>- 保固期限: 正常使用下保固六個月</p>
<p>顧客諮詢服務中心: 本公司客服中心</p>
<p><strong>GAMA 超強啟動力</strong></p>
<p>100% 啟動 12V 汽油車，堆高機，12V 發動機，大型汽車</p>
<p><strong>GAMA 汽車救援使用方法</strong></p>
<p>1. 按鈕確認電瓶電壓大於 12.6V</p>
<p>2. 如果電壓不夠，請先充電</p>
<p>3. 打開引擎蓋確認車子的正極 + 及負極 -</p>
<p>4. 先把紅色夾子夾上汽車電池的正極</p>
<p>5. 再將黑色夾子夾上汽車電池的負極</p>
<p>6. 回到車子發動車子</p>
<p>7. 引擎發動後再取下夾子</p>
<p>8. 先移除黑色的夾子</p>
<p>9. 再移除紅色的夾子</p>
<p><strong>GAMA 充電器使用方式</strong></p>
<p>1. 有使用過救車組就必須充電</p>
<p>2. 電池特性會自行放電，平常備用時，每3個月至少補充電一次，充電時電池電壓顯示至少到 15V ± 0.1，當電池充飽可以多充 3-5 小時，不可忘記拔除插頭，否則會損壞充電器與救車組電池</p>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 20. gtx7a
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'gtx7a',
    name: 'GAMA機車電池 GTX7A-BS 7號電池',
    image: '/assets/images/7a-white-600x601.png',
    price: 760,
    salePrice: 460,
    priceMax: null,
    status: 'in-stock',
    category: '機車電池',
    galleryImages: [
      '/assets/images/7a-white-600x601.png',
      '/assets/images/7aw-600x600.jpg',
      '/assets/images/7aw2-600x600.jpg',
      '/assets/images/7aw3-600x600.jpg',
      '/assets/images/7aw6-600x600.jpg',
    ],
    descriptionHtml: `
<p>#重量有限 &nbsp; #一單一個</p>
<p><strong>GAMA翠光 GTX7A-BS 機車電池</strong></p>
<p>品牌: GAMA</p>
<p>型號: GTX7A-BS</p>
<p>標頭: 機車電源</p>
<p>電壓: 12V</p>
<p>容量: 7.0AH</p>
<p>尺寸: 長14.8cm X 寬8.5cm X 高9.2cm</p>
<p>重量: 2.48KG</p>
<p>產地: 臺灣</p>
<p>顏色: 黑色</p>
<p><strong>GAMA 產品保證</strong></p>
<p>- 保固範圍: 新品瑕疵</p>
<p>- 保固來源: 原廠保固</p>
<p>- 保固期限: 正常使用下保固一個月</p>
<p>- 顧客諮詢服務中心: 本公司客服中心</p>
<p><strong>注意事項</strong></p>
<p>本電池為完全密關式，但如操作不當亦會引起爆炸等傷害，請嚴守下列事項：</p>
<p>1. 無論在充電或其他時候，不可將密閉栓取下，以免發生危險。</p>
<p>2. 除原裝配備之電池的車型外，請勿使用於其他用途。</p>
<p>3. 充電狀態檢查請使用電壓表測試（正常電壓 12.7V）。</p>
<p>4. 電池安裝應牢固，不得鬆脫或正、負極接反。</p>
<p>5. 嚴禁放置於高溫或有煙火之場所。</p>
<p>6. 眼睛、皮膚、衣服沾附電解液時，請立即以清水充洗，並快速找醫師檢查。</p>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 21. gtx7b
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'gtx7b',
    name: 'GAMA機車電池 GTX7B-BS 7號電池',
    image: '/assets/images/7b-white-600x602.png',
    price: 850,
    salePrice: 570,
    priceMax: null,
    status: 'in-stock',
    category: '機車電池',
    galleryImages: [
      '/assets/images/7b-white-600x602.png',
      '/assets/images/7bw-600x600.jpg',
      '/assets/images/7bw2-600x600.jpg',
      '/assets/images/7bw4-600x600.jpg',
    ],
    descriptionHtml: `
<p>#重量有限 &nbsp; #一單一個</p>
<p><strong>GAMA翠光 GTX7B-BS 機車電池</strong></p>
<p>品牌: GAMA</p>
<p>型號: GTX7B-BS7</p>
<p>標頭: 機車電源</p>
<p>電壓: 12V</p>
<p>容量: 7.0AH</p>
<p>尺寸: 長14.8cm X 寬6.4cm X 高9.4cm</p>
<p>重量: 2.0KG</p>
<p>產地: 臺灣</p>
<p>顏色: 黑色</p>
<p><strong>GAMA 產品保證</strong></p>
<p>- 保固範圍: 新品瑕疵</p>
<p>- 保固來源: 原廠保固</p>
<p>- 保固期限: 正常使用下保固一個月</p>
<p>- 顧客諮詢服務中心: 本公司客服中心</p>
<p><strong>注意事項</strong></p>
<p>本電池為完全密關式，但如操作不當亦會引起爆炸等傷害，請嚴守下列事項：</p>
<p>1. 無論在充電或其他時候，不可將密閉栓取下，以免發生危險。</p>
<p>2. 除原裝配備之電池的車型外，請勿使用於其他用途。</p>
<p>3. 充電狀態檢查請使用電壓表測試（正常電壓 12.7V）。</p>
<p>4. 電池安裝應牢固，不得鬆脫或正、負極接反。</p>
<p>5. 嚴禁放置於高溫或有煙火之場所。</p>
<p>6. 眼睛、皮膚、衣服沾附電解液時，請立即以清水充洗，並快速找醫師檢查。</p>
`,
  },

  // ─────────────────────────────────────────────────────────────
  // 22. gtx5l
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'gtx5l',
    name: 'GAMA機車電池 GTX5L-BS 5號電池',
    image: '/assets/images/5l-white-600x595.png',
    price: 680,
    salePrice: 420,
    priceMax: null,
    status: 'in-stock',
    category: '機車電池',
    galleryImages: [
      '/assets/images/5l-white-600x595.png',
      '/assets/images/5lw-600x600.jpg',
      '/assets/images/5lw2-600x600.jpg',
      '/assets/images/5lw3-600x600.jpg',
      '/assets/images/5lw4-600x600.jpg',
    ],
    descriptionHtml: `
<p>重量有限 &nbsp; 一單只能購買一個</p>
<p><strong>GAMA 12V / 4.2Ah SEALED BATTERY</strong></p>
<p>商品品名: GAMA機車電池 5號電池 GTX5L-BS</p>
<p>電壓: 12V</p>
<p>安培數: 4.3AH（電容量）</p>
<p>機車用鉛酸蓄電池</p>
<p>尺寸: 113 × 70 × 106 mm</p>
<p>商品產地: 台灣</p>
<p><strong>GAMA 產品保證</strong></p>
<p>- 保固範圍: 新品瑕疵</p>
<p>- 保固來源: 原廠保固</p>
<p>- 保固期限: 正常使用下保固一個月</p>
<p>- 顧客諮詢服務中心: 本公司客服中心</p>
<p><strong>注意事項</strong></p>
<p>本電池為完全密關式，但如操作不當亦會引起爆炸等傷害，請嚴守下列事項：</p>
<p>1. 無論在充電或其他時候，不可將密閉栓取下，以免發生危險。</p>
<p>2. 除原裝配備之電池的車型外，請勿使用於其他用途。</p>
<p>3. 充電狀態檢查請使用電壓表測試（正常電壓 12.7V）。</p>
<p>4. 電池安裝應牢固，不得鬆脫或正、負極接反。</p>
<p>5. 嚴禁放置於高溫或有煙火之場所。</p>
<p>6. 眼睛、皮膚、衣服沾附電解液時，請立即以清水充洗，並快速找醫師檢查。</p>
`,
  },
];

const navigationData = [
  { label: 'GAMA 官網首頁', href: 'https://www.gama.tw/', order: 0 },
  { label: 'GAMA 商城', href: '/', order: 1 },
  { label: 'GAMA方案', order: 2 },
  { label: 'GAMA 汽車/機車百貨', order: 3 },
  { label: 'GAMA 會員', order: 4 },
  { label: '購物車', href: '/cart', order: 5 },
  { label: '購物需知', order: 6 },
];

async function main() {
  // Seed products (create only — never overwrites admin edits)
  console.log('Seeding products...');
  for (const p of productsData) {
    const exists = await prisma.product.findUnique({ where: { slug: p.slug } });
    if (!exists) {
      await prisma.product.create({
        data: {
          slug: p.slug,
          name: p.name,
          image: p.image,
          price: p.price,
          salePrice: p.salePrice ?? null,
          priceMax: p.priceMax ?? null,
          status: p.status,
          category: p.category,
          galleryImages: p.galleryImages,
          descriptionHtml: p.descriptionHtml,
          featured: true,
        },
      });
    }
  }

  console.log('Seeding navigation...');
  await prisma.navigationItem.deleteMany();

  // Create top-level items
  const topItems = await Promise.all(
    navigationData.map((item) =>
      prisma.navigationItem.create({
        data: {
          label: item.label,
          href: item.href,
          order: item.order,
        },
      })
    )
  );

  // Map labels to IDs for easier reference
  const itemMap = new Map(topItems.map((item) => [item.label, item.id]));

  // Add children for "GAMA方案"
  const gamaPlanId = itemMap.get('GAMA方案');
  if (gamaPlanId) {
    const children1 = await Promise.all([
      prisma.navigationItem.create({ data: { label: 'GAMA 隔熱紙方案', parentId: gamaPlanId, order: 0 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 玻璃外貼膜方案', parentId: gamaPlanId, order: 1 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 車漆保護膜方案', parentId: gamaPlanId, order: 2 } }),
    ]);

    const heatFilmId = children1[0].id;
    await Promise.all([
      prisma.navigationItem.create({ data: { label: 'GAMA TESLA 特斯拉專屬C系列隔熱紙優惠專案', href: '/tesla-c-series', parentId: heatFilmId, order: 0 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 線上預約方案', href: '/reservation', parentId: heatFilmId, order: 1 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 一般車款C系列專案', href: '/c-series', parentId: heatFilmId, order: 2 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA TESLA 2026 早鳥線上預約', href: '/tesla-2026', parentId: heatFilmId, order: 3 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 納智捷n7專案', href: '/n7', parentId: heatFilmId, order: 4 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA MG全系列隔熱紙 2026 線上預約方案', href: '/mg', parentId: heatFilmId, order: 5 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA MG車款天窗TX系列售價', href: '/mg-tx', parentId: heatFilmId, order: 6 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA KIA EV6全系列隔熱紙 2026 線上預約方案', href: '/kia-ev6', parentId: heatFilmId, order: 7 } }),
    ]);

    const glassId = children1[1].id;
    await Promise.all([
      prisma.navigationItem.create({ data: { label: 'GAMA 冰盾前檔外貼隔熱膜', href: '/ice-shield-front', parentId: glassId, order: 0 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 冰盾天窗外貼隔熱膜', href: '/ice-shield-sunroof', parentId: glassId, order: 1 } }),
    ]);

    const ppfId = children1[2].id;
    await Promise.all([
      prisma.navigationItem.create({ data: { label: 'GAMA PPF S10 "犀牛皮" 車體包膜(預約施工)', href: '/ppf-s10', parentId: ppfId, order: 0 } }),
    ]);
  }

  // Add children for "GAMA 汽車/機車百貨"
  const martId = itemMap.get('GAMA 汽車/機車百貨');
  if (martId) {
    const children2 = await Promise.all([
      prisma.navigationItem.create({ data: { label: 'GAMA 汽車/機車美容', parentId: martId, order: 0 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 汽車配件', parentId: martId, order: 1 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 汽車救援電池', parentId: martId, order: 2 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 機車電池', parentId: martId, order: 3 } }),
    ]);

    const beautyId = children2[0].id;
    await Promise.all([
      prisma.navigationItem.create({ data: { label: '紫爆 GAMA 翠光車漆保護水鍍膜', href: '/water-coating', parentId: beautyId, order: 0 } }),
      prisma.navigationItem.create({ data: { label: '紫爆 GAMA 鋼圈專用鐵粉清潔劑', href: '/wheel-cleaner', parentId: beautyId, order: 1 } }),
      prisma.navigationItem.create({ data: { label: '紫爆 GAMA 車漆專用鐵粉清潔劑', href: '/paint-cleaner', parentId: beautyId, order: 2 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 頂級玻璃鍍膜', href: '/glass-coating', parentId: beautyId, order: 3 } }),
    ]);

    const partsId = children2[1].id;
    await Promise.all([
      prisma.navigationItem.create({ data: { label: 'GAMA 特斯拉 Model Y/3 空氣濾網', href: '/air-filter', parentId: partsId, order: 0 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 特斯拉 Model Y 天窗伸縮遮陽簾', href: '/sunshade', parentId: partsId, order: 1 } }),
    ]);

    const carBatteryId = children2[2].id;
    await Promise.all([
      prisma.navigationItem.create({ data: { label: 'GAMA救車電池 T500', href: '/t500', parentId: carBatteryId, order: 0 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA救車電池 T400', href: '/t400', parentId: carBatteryId, order: 1 } }),
    ]);

    const motoBatteryId = children2[3].id;
    await Promise.all([
      prisma.navigationItem.create({ data: { label: 'GAMA機車電池 GTX7A-BS7號電池', href: '/gtx7a', parentId: motoBatteryId, order: 0 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA機車電池 GTX7B-BS7號電池', href: '/gtx7b', parentId: motoBatteryId, order: 1 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA機車電池 GTX5L-BS5號電池', href: '/gtx5l', parentId: motoBatteryId, order: 2 } }),
    ]);
  }

  // Add children for "GAMA 會員"
  const memberId = itemMap.get('GAMA 會員');
  if (memberId) {
    await Promise.all([
      prisma.navigationItem.create({ data: { label: '註冊', href: '/register', parentId: memberId, order: 0 } }),
      prisma.navigationItem.create({ data: { label: '登入', href: '/login', parentId: memberId, order: 1 } }),
      prisma.navigationItem.create({ data: { label: '聯絡我們', href: '/contact', parentId: memberId, order: 2 } }),
      prisma.navigationItem.create({ data: { label: 'GAMA 電子保卡', href: 'https://gama-tw.com/login', parentId: memberId, order: 3 } }),
    ]);
  }

  // Add children for "購物需知"
  const shoppingId = itemMap.get('購物需知');
  if (shoppingId) {
    await Promise.all([
      prisma.navigationItem.create({ data: { label: '付款方式', href: '/payment', parentId: shoppingId, order: 0 } }),
      prisma.navigationItem.create({ data: { label: '運送方式', href: '/shipping', parentId: shoppingId, order: 1 } }),
      prisma.navigationItem.create({ data: { label: '常見問題 FAQ', href: '/faq', parentId: shoppingId, order: 2 } }),
      prisma.navigationItem.create({ data: { label: '退換貨說明', href: '/returns', parentId: shoppingId, order: 3 } }),
    ]);
  }

  console.log(`✅ Seeded navigation items`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
