'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

type ContentTab = 'plan' | 'model-s' | 'model-3' | 'model-x' | 'model-y' | 'gifts';

const TABS: { key: ContentTab; label: string }[] = [
  { key: 'plan',    label: '特斯拉 早鳥預約' },
  { key: 'model-s', label: '特斯拉 MODEL S 專案' },
  { key: 'model-3', label: '特斯拉 MODEL 3 專案' },
  { key: 'model-x', label: '特斯拉 MODEL X 專案' },
  { key: 'model-y', label: '特斯拉 MODEL Y 專案' },
  { key: 'gifts',   label: '早鳥配套(六選一)參考圖' },
];

const LOCATIONS = [
  '臺北-南港菲力克斯隔熱紙','臺北-北投玖昇隔熱紙','臺北-濱江街誠隆隔熱紙',
  '新北-中和藍天隔熱紙','新北-新莊汎翔隔熱紙','新竹-弘群隔熱紙',
  '新竹-竹北昱強汽車大樓隔熱紙','桃園-群展汽車大樓隔熱紙平鎮店','桃園-群展汽車大樓隔熱紙中壢店',
  '臺中-涼崧汽車大樓隔熱紙','臺中-楓采汽車大樓隔熱紙','臺中-新戰汽車大樓隔熱紙',
  '臺中-倍斯特隔熱紙','臺中-美力可汽車大樓隔熱紙','臺中-群逸專業隔熱紙',
  '臺中-裕民隔熱紙','臺中-膜境隔熱紙','彰化-新戰汽車大樓隔熱紙',
  '彰化-中央隔熱紙','彰化-全新隔熱紙','臺南-上昇隔熱紙',
  '臺南-永仁隔熱紙東區','臺南-永仁隔熱紙南區','臺南-坤獅隔熱紙',
  '臺南-順興汽車大樓隔熱紙','臺南-瑞登隔熱紙','高雄-統盛隔熱紙',
  '高雄-尚賓隔熱紙','屏東-冠昇汽車隔熱紙','宜蘭-宇晟隔熱紙',
  '宜蘭-錦吉隔熱紙','花蓮-錦吉隔熱紙',
];

export default function Tesla2026Page() {
  const [contentTab, setContentTab] = useState<ContentTab>('plan');
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({
    tesla: 'MODEL 3',
    series: 'TX氮化金屬',
    tpu: 'TPU S7 Model 3 天窗',
    gift: 'GAMA早鳥方案A - GAMA兔年手機架套裝3色1組',
    location: '臺北-南港菲力克斯隔熱紙',
    giftlocation: '宅配到府',
    vat: '二聯式發票',
  });

  const set = (field: string, value: string) =>
    setFormData((p) => ({ ...p, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Added to cart!');
  };

  return (
    <>
      <StandardHeader />
      <div id="page" className="site product-page-content">
        <a className="skip-link screen-reader-text" href="#content">Skip to content</a>

        <div id="content" className="site-content">
          <div className="container">
            <section className="wrap-detail-page">
              <div className="row">
                <div id="primary" className="content-area col-12">
                  <main id="main" className="site-main post-detail-content woocommerce-products">
                    <div className="woocommerce-notices-wrapper"></div>

                    <div id="product-1441" className="product">
                      <div className="product-detail-wrapper">

                        {/* ── Gallery ── */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image
                                src="/assets/images/tesla2026-main.png"
                                alt="GAMA 特斯拉隔熱紙 2026 早鳥線上預約方案"
                                width={600}
                                height={602}
                                className="wp-post-image"
                                priority
                              />
                            </div>
                          </figure>
                        </div>

                        {/* ── Summary ── */}
                        <div className="summary entry-summary">
                          <div className="breadcrumb-wrap">
                            <div className="breadcrumbs">
                              <span><Link href="/">GAMA線上商城</Link></span>{' > '}
                              <span><a href="/shop">Products</a></span>{' > '}
                              <span><a href="/product-category/gamawft">GAMA 汽車隔熱紙</a></span>{' > '}
                              <span className="current-item">GAMA 特斯拉隔熱紙 2026 早鳥線上預約方案</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">
                            GAMA 特斯拉隔熱紙 2026 <br />早鳥線上預約方案
                          </h1>
                          <p className="price">
                            <span className="woocommerce-Price-amount amount">
                              <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>6,000</bdi>
                            </span>
                          </p>

                          {/* ── Order form ── */}
                          <form className="cart" onSubmit={handleSubmit}>
                            <table className="thwepo-extra-options thwepo_simple" cellSpacing={0}>
                              <tbody>
                                <tr>
                                  <td colSpan={2} className="section-title"><h3>TESLA ONLINE</h3></td>
                                </tr>

                                {/* 車款 */}
                                <tr>
                                  <td className="label leftside"><label className="label-tag">車款</label> <abbr className="required" title="Required">*</abbr></td>
                                  <td className="value leftside">
                                    <select id="tesla" name="tesla" value={formData.tesla} onChange={(e) => set('tesla', e.target.value)} className="thwepof-input-field validate-required">
                                      {['MODEL 3','MODEL Y','MODEL S','MODEL X'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    </select>
                                  </td>
                                </tr>

                                {/* 方案系列 */}
                                <tr>
                                  <td className="label leftside"><label className="label-tag">方案系列</label> <abbr className="required" title="Required">*</abbr></td>
                                  <td className="value leftside">
                                    <select id="series" name="series" value={formData.series} onChange={(e) => set('series', e.target.value)} className="thwepof-input-field validate-required">
                                      {['TX氮化金屬','MX黑盾抗菌','E系列翠光系列','LA磁控極黑金屬系列','現場決定系列'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    </select>
                                  </td>
                                </tr>

                                {/* 天窗冰盾外貼 */}
                                <tr>
                                  <td className="label leftside"><label className="label-tag">天窗冰盾外貼</label> <abbr className="required" title="Required">*</abbr></td>
                                  <td className="value leftside">
                                    <select id="tpu" name="tpu" value={formData.tpu} onChange={(e) => set('tpu', e.target.value)} className="thwepof-input-field validate-required">
                                      {['TPU S7 Model 3 天窗','TPU S7 Model Y 天窗','TPU S7 Model S 天窗','TPU S7 Model X 蝶翼','不需要'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    </select>
                                  </td>
                                </tr>

                                {/* 早鳥方案選擇 */}
                                <tr>
                                  <td className="label leftside"><label className="label-tag">早鳥方案選擇</label> <abbr className="required" title="Required">*</abbr></td>
                                  <td className="value leftside">
                                    <select id="gift" name="gift" value={formData.gift} onChange={(e) => set('gift', e.target.value)} className="thwepof-input-field validate-required">
                                      <option value="GAMA早鳥方案A - GAMA兔年手機架套裝3色1組">GAMA早鳥方案A - GAMA兔年手機架套裝3色1組</option>
                                      <option value="GAMA早鳥方案B – GAMA 特斯拉車牌架(M3/MY ONLY)，煥新Y不適用">GAMA早鳥方案B – GAMA 特斯拉車牌架(M3/MY ONLY)，煥新Y不適用</option>
                                      <option value="GAMA早鳥方案C – GAMA 冰盾折價券1000元">GAMA早鳥方案C – GAMA 冰盾折價券1000元</option>
                                      <option value="GAMA早鳥方案D – GAMA 輪胎折價券2000元">GAMA早鳥方案D – GAMA 輪胎折價券2000元</option>
                                      <option value="GAMA早鳥方案E – GAMA 特斯拉 Model Y/3 空氣濾網2年2套">GAMA早鳥方案E – GAMA 特斯拉 Model Y/3 空氣濾網2年2套</option>
                                      <option value="GAMA早鳥方案F - GAMA 特斯拉Model Y/3 螢幕保護貼 (價值1000元)">GAMA早鳥方案F - GAMA 特斯拉Model Y/3 螢幕保護貼 (價值1000元)</option>
                                    </select>
                                  </td>
                                </tr>

                                {/* 預約施工地點 */}
                                <tr>
                                  <td className="label leftside"><label className="label-tag">預約施工地點</label> <abbr className="required" title="Required">*</abbr></td>
                                  <td className="value leftside">
                                    <select id="location" name="location" value={formData.location} onChange={(e) => set('location', e.target.value)} className="thwepof-input-field validate-required">
                                      {LOCATIONS.map((v) => <option key={v} value={v}>{v}</option>)}
                                    </select>
                                  </td>
                                </tr>

                                {/* 配件領取地點 */}
                                <tr>
                                  <td className="label leftside"><label className="label-tag">配件領取地點</label> <abbr className="required" title="Required">*</abbr></td>
                                  <td className="value leftside">
                                    <select id="giftlocation" name="giftlocation" value={formData.giftlocation} onChange={(e) => set('giftlocation', e.target.value)} className="thwepof-input-field validate-required">
                                      {['宅配到府','全臺車麗屋','全臺麗車坊','全臺車之輪','全臺八百屋','不需要'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    </select>
                                  </td>
                                </tr>

                                {/* 發票 */}
                                <tr>
                                  <td className="label leftside"><label className="label-tag">發票</label> <abbr className="required" title="Required">*</abbr></td>
                                  <td className="value leftside">
                                    <select id="vat" name="vat" value={formData.vat} onChange={(e) => set('vat', e.target.value)} className="thwepof-input-field validate-required">
                                      {['二聯式發票','三聯式發票'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    </select>
                                  </td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="quantity">
                              <label className="screen-reader-text" htmlFor="quantity">quantity</label>
                              <input type="number" id="quantity" className="input-text qty text" step="1" min="1" name="quantity" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} title="Qty" size={4} />
                            </div>
                            <button type="submit" className="single_add_to_cart_button button alt">Add to cart</button>
                          </form>

                          <div className="product_meta">
                            <span className="posted_in">Category: <a href="/product-category/gamawft" rel="tag">GAMA 汽車隔熱紙</a></span>
                          </div>
                        </div>
                      </div>

                      {/* ── Tabs ── */}
                      <div className="row">
                        <div className="col-12">
                          <div className="woocommerce-tabs wc-tabs-wrapper">
                            <ul className="tabs wc-tabs" role="tablist">
                              <li className="description_tab active" role="tab">
                                <a href="#tab-description">Description</a>
                              </li>
                            </ul>

                            <div className="woocommerce-Tabs-panel panel entry-content wc-tab" role="tabpanel">
                              <h2>Description</h2>
                              <div className="elementor elementor-1441">
                                <section className="elementor-section elementor-top-section">
                                  <div className="elementor-container elementor-column-gap-default">
                                    <div className="elementor-widget-wrap">
                                      <div className="elementor-tabs">

                                        {/* Inner tab titles */}
                                        <div className="elementor-tabs-wrapper" role="tablist">
                                          {TABS.map(({ key, label }) => (
                                            <div
                                              key={key}
                                              className={`elementor-tab-title elementor-tab-desktop-title${contentTab === key ? ' elementor-active' : ''}`}
                                              onClick={() => setContentTab(key)}
                                              role="tab"
                                            >
                                              {label}
                                            </div>
                                          ))}
                                        </div>

                                        <div className="elementor-tabs-content-wrapper">

                                          {/* Tab 1: 早鳥預約 */}
                                          {contentTab === 'plan' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <h3><span style={{color:'#0000ff'}}>✅<strong>早鳥預約專案 :</strong></span></h3>
                                              <p><strong>2026 TESLA交車，<br />GAMA線上預約，邀您一起領尊榮好禮！<br />消費滿28999元即享以下6禮選1，送完為止！</strong></p>
                                              <ol>
                                                <li><strong>GAMA兔兔手機架套裝（3色1套，價值2000元）</strong></li>
                                                <li><strong>GAMA 特斯拉車牌架現場安裝，煥新Y不適用（價值1500元）</strong></li>
                                                <li><strong>GAMA 冰盾折價劵1000元</strong></li>
                                                <li><strong>GAMA 輪胎折價劵2000元</strong></li>
                                                <li><strong>GAMA 特斯拉Model Y/3 空氣濾網 (2年內2套)<span style={{color:'#ff0000'}}>(DIY更換，GAMA不提供更換服務)</span></strong></li>
                                                <li><strong>GAMA 特斯拉Model Y/3 螢幕保護貼 (價值1000元)</strong></li>
                                              </ol>
                                              <h3><span style={{color:'#0000ff'}}>✅<strong>活動日期 :</strong></span></h3>
                                              <p><strong>2026，本專案價格依GAMA官網特斯拉車主TESLA專案價公告價格為準，訂購刷卡方案請與GAMA小編聯繫.</strong></p>
                                              <h3>✅<strong><span style={{color:'#0000ff'}}>線上小編 :</span></strong></h3>
                                              <p><strong>https://lin.ee/Ym3jNGO</strong></p>
                                              <h3><span style={{color:'#0000ff'}}>✅<strong>專案內容 :</strong></span></h3>
                                              <p><strong>1. 特斯拉車主全車指定GAMA隔熱紙方案，並完成線上刷卡預定車主.</strong></p>
                                              <p><strong>1-1. 可享有優先排定施工時間和地點.</strong><br /><strong>1-2. GAMA 早鳥方案配套，6選1.</strong></p>
                                              <p><strong><span style={{color:'#ff6600'}}>GAMA早鳥方案A:</span><br /><span style={{color:'#ff6600'}}>GAMA兔兔手機架套裝</span></strong></p>
                                              <p><strong><span style={{color:'#ff6600'}}>GAMA早鳥方案B:</span><br /><span style={{color:'#ff6600'}}>GAMA 特斯拉車牌架，煥新Y不適用</span></strong></p>
                                              <p><strong><span style={{color:'#ff6600'}}>GAMA早鳥方案C:</span><br /><span style={{color:'#ff6600'}}>GAMA 冰盾折價券1000元</span></strong></p>
                                              <p><strong><span style={{color:'#ff6600'}}>GAMA早鳥方案D:</span><br /><span style={{color:'#ff6600'}}>GAMA 輪胎折價券2000元</span></strong></p>
                                              <p><strong><span style={{color:'#ff6600'}}>GAMA早鳥方案E:</span><br /><span style={{color:'#ff6600'}}>GAMA 特斯拉Model Y/3 空氣濾網 (2年內2套)<span style={{color:'#ff0000'}}>(DIY更換，GAMA不提供更換服務)</span></span></strong></p>
                                              <h5><span style={{color:'#ff6600'}}><strong>GAMA早鳥方案F:</strong></span></h5>
                                              <h5><span style={{color:'#ff6600'}}><strong>GAMA 特斯拉Model Y/3 螢幕保護貼 (價值1000元)</strong></span></h5>
                                              <h3>✅<strong><span style={{color:'#0000ff'}}>注意事項 :</span></strong></h3>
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
                                            </div>
                                          )}

                                          {/* Tab 2: Model S */}
                                          {contentTab === 'model-s' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <Image src="/assets/images/tesla2026-model-s.png" alt="Tesla Model S 2026 專案" width={1239} height={2560} style={{width:'100%',height:'auto'}} />
                                            </div>
                                          )}

                                          {/* Tab 3: Model 3 */}
                                          {contentTab === 'model-3' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <Image src="/assets/images/tesla2026-model-3.png" alt="Tesla Model 3 2026 專案" width={1167} height={2560} style={{width:'100%',height:'auto'}} />
                                            </div>
                                          )}

                                          {/* Tab 4: Model X */}
                                          {contentTab === 'model-x' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <Image src="/assets/images/tesla2026-model-x.png" alt="Tesla Model X 2026 專案" width={1036} height={2134} style={{width:'100%',height:'auto'}} />
                                            </div>
                                          )}

                                          {/* Tab 5: Model Y */}
                                          {contentTab === 'model-y' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <Image src="/assets/images/tesla2026-model-y.png" alt="Tesla Model Y 2026 專案" width={1030} height={2134} style={{width:'100%',height:'auto'}} />
                                            </div>
                                          )}

                                          {/* Tab 6: Gift images */}
                                          {contentTab === 'gifts' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <p><Image src="/assets/images/tesla2026-gift1.jpg" alt="早鳥配套參考圖1" width={1479} height={1109} style={{width:'100%',height:'auto'}} /></p>
                                              <p><Image src="/assets/images/tesla2026-gift2.jpg" alt="早鳥配套參考圖2" width={1181} height={1181} style={{width:'100%',height:'auto'}} /></p>
                                              <p><Image src="/assets/images/tesla2026-cert1.jpg" alt="經銷商授權書1" width={1498} height={706} style={{width:'100%',height:'auto'}} /></p>
                                              <p><Image src="/assets/images/tesla2026-cert2.jpg" alt="經銷商授權書2" width={1498} height={548} style={{width:'100%',height:'auto'}} /></p>
                                              <p><Image src="/assets/images/tesla2026-gift3.jpg" alt="早鳥配套參考圖3" width={800} height={856} style={{width:'100%',height:'auto'}} /></p>
                                              <p><Image src="/assets/images/tesla2026-gift4.jpg" alt="早鳥配套參考圖4" width={936} height={990} style={{width:'100%',height:'auto'}} /></p>
                                            </div>
                                          )}

                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </section>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </main>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
