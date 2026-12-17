'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

type ContentTab = 'spec' | 's6' | 's6t' | 'features' | 'notes';
type MainTab = 'description' | 'info';

const CONTENT_TABS: { key: ContentTab; label: string }[] = [
  { key: 'spec',     label: '產品規格' },
  { key: 's6',      label: 'S6冰盾隔熱膜介紹' },
  { key: 's6t',     label: 'S6T冰盾隔熱膜介紹' },
  { key: 'features', label: '前檔冰盾外貼隔熱特性' },
  { key: 'notes',   label: '注意事項' },
];

const variations = [
  { id: 2784, label: 'S6T冰盾前檔外貼膜', price: 13000 },
  { id: 2783, label: 'S6 冰盾前檔外貼膜', price: 15000 },
  { id: 3747, label: 'S5冰盾前檔外貼膜',  price: 15000 },
  { id: 3748, label: 'T5冰盾前檔外貼膜',  price: 15000 },
];

export default function IceShieldFrontPage() {
  const [mainTab, setMainTab]       = useState<MainTab>('description');
  const [contentTab, setContentTab] = useState<ContentTab>('spec');
  const [quantity, setQuantity]     = useState(1);
  const [selected, setSelected]     = useState('');

  const matched = variations.find((v) => v.label === selected);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matched) return alert('請選擇產品');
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

                    <div id="product-2761" className="product">
                      <div className="product-detail-wrapper">

                        {/* ── Gallery ── */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image
                                src="/assets/images/iceshield-main.png"
                                alt="GAMA 冰盾前檔外貼隔熱線上預約"
                                width={600}
                                height={680}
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
                              <span><a href="/product-category/gamatpu">GAMA 汽車外貼膜</a></span>{' > '}
                              <span className="current-item">GAMA 冰盾前檔外貼隔熱 線上預約</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">
                            GAMA 冰盾前檔外貼隔熱<br />線上預約
                          </h1>

                          <p className="price">
                            {matched ? (
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{matched.price.toLocaleString()}</bdi>
                              </span>
                            ) : (
                              <>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>13,000</bdi>
                                </span>
                                {' – '}
                                <span className="woocommerce-Price-amount amount">
                                  <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>15,000</bdi>
                                </span>
                              </>
                            )}
                          </p>

                          {/* Variations form */}
                          <form className="variations_form cart" onSubmit={handleSubmit}>
                            <table className="variations" cellSpacing={0} role="presentation">
                              <tbody>
                                <tr>
                                  <th className="label">
                                    <label htmlFor="product-select">產品選擇</label>
                                  </th>
                                  <td className="value">
                                    <select
                                      id="product-select"
                                      value={selected}
                                      onChange={(e) => setSelected(e.target.value)}
                                    >
                                      <option value="">Choose an option</option>
                                      {variations.map((v) => (
                                        <option key={v.id} value={v.label}>{v.label}</option>
                                      ))}
                                    </select>
                                  </td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="single_variation_wrap">
                              <div className="woocommerce-variation-add-to-cart variations_button">
                                <div className="quantity">
                                  <label className="screen-reader-text" htmlFor="quantity">quantity</label>
                                  <input
                                    type="number"
                                    id="quantity"
                                    className="input-text qty text"
                                    step="1"
                                    min="1"
                                    name="quantity"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                    title="Qty"
                                    size={4}
                                  />
                                </div>
                                <button
                                  type="submit"
                                  className={`single_add_to_cart_button button alt${!matched ? ' disabled' : ''}`}
                                  disabled={!matched}
                                >
                                  Add to cart
                                </button>
                              </div>
                            </div>
                          </form>

                          <div className="product_meta">
                            <span className="sku_wrapper">SKU: <span className="sku">N/A</span></span>
                            {' '}
                            <span className="posted_in">
                              Category: <a href="/product-category/gamatpu" rel="tag">GAMA 汽車外貼膜</a>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* ── Tabs ── */}
                      <div className="row">
                        <div className="col-12">
                          <div className="woocommerce-tabs wc-tabs-wrapper">
                            <ul className="tabs wc-tabs" role="tablist">
                              <li className={`description_tab${mainTab === 'description' ? ' active' : ''}`} role="tab" onClick={() => setMainTab('description')}>
                                <a href="#tab-description">Description</a>
                              </li>
                              <li className={`additional_information_tab${mainTab === 'info' ? ' active' : ''}`} role="tab" onClick={() => setMainTab('info')}>
                                <a href="#tab-additional_information">Additional information</a>
                              </li>
                            </ul>

                            {/* Description Tab */}
                            {mainTab === 'description' && (
                              <div className="woocommerce-Tabs-panel panel entry-content wc-tab" role="tabpanel">
                                <h2>Description</h2>
                                <div className="elementor elementor-2761">
                                  <section className="elementor-section elementor-top-section">
                                    <div className="elementor-container elementor-column-gap-default">
                                      <div className="elementor-widget-wrap">
                                        <div className="elementor-tabs">

                                          {/* Inner tab titles */}
                                          <div className="elementor-tabs-wrapper" role="tablist">
                                            {CONTENT_TABS.map(({ key, label }) => (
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

                                            {/* Tab 1: 產品規格 */}
                                            {contentTab === 'spec' && (
                                              <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                                <Image src="/assets/images/iceshield-s6spec.png" alt="產品規格" width={1760} height={1174} style={{ width: '100%', height: 'auto' }} />
                                                <p><strong>*注意*</strong><br />外貼膜產品為消耗品，會因環境、氣候、使用者駕駛行為以及其他外在影響，而影響產品使用時效，一般情況下皆可達到1年以上使用期。</p>
                                              </div>
                                            )}

                                            {/* Tab 2: S6介紹 */}
                                            {contentTab === 's6' && (
                                              <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                                <h5><strong>冰盾超跑外貼膜S6說明</strong></h5>
                                                <p><strong>GAMA冰盾外貼膜S6是具有隔熱及防爆玻璃的外貼防護罩，它具有吸收極高的衝擊力特性，可以有效阻止在高速行駛下石子鈍器飛濺而引起的擋風玻璃破裂，提高車内人員的行駛安全！</strong></p>
                                                <p><strong>GAMA冰盾外貼膜S6的表面硬塗層具有超强的防刮性能，能夠有效降低雨刷等物體對它磨損傷害，同時防止路邊危險物品衝擊造成的刮傷！</strong></p>
                                                <p><strong>特別說明此產品屬於消耗產品，表面防刮效果會隨使用方式、雨刷使用、化學藥劑沾黏及天候狀況自然衰退。</strong></p>
                                                <p><strong>建議可搭配使用GAMA翠光防護乳保養延長冰盾外貼膜的產品使用壽命。</strong></p>
                                                <p><strong>GAMA冰盾外貼防爆膜非防彈膜，因此不保證車輛在跟車、競速、賽道、超車等情況下完全不會有任何破損.</strong></p>
                                                <h5><strong>產品定價: NT 2萬元整</strong></h5>
                                                <h5><strong>GAMA冰盾超跑玻璃盾甲數據</strong></h5>
                                                <p><strong>產品型號: 冰盾 S6</strong><br /><strong>整支規格: 1.22m x 30m</strong><br /><strong>單車規格: 1.22m x 1.6m</strong><br /><strong>產品材質：柔性耐候PET</strong><br /><strong>產品施工: 四向收縮</strong><br /><strong>產品厚度: 6MIL</strong><br /><strong>塗層硬度: 7H</strong><br /><strong>產品隔熱: 95%</strong><br /><strong>產品透光: 75%</strong><br /><strong>隔熱效果: 熱焦耳BTU從2197降到35.6</strong></p>
                                                <h5><strong>產品特色:</strong></h5>
                                                <p><strong>衝擊防護：有效抵抗外力衝擊</strong><br /><strong>視野清晰：炫光降低率高達5%</strong><br /><strong>鍍膜效果：表面有鍍膜級撥水效果</strong><br /><strong>提升耐用：抗斷裂強度100pounds/inch</strong></p>
                                                <h5><strong>耐磨說明：</strong></h5>
                                                <p><strong>-）使用1cm小碎石進行模擬測試將冰盾貼在玻璃上並垂直固定，距離40cm的距離下使用壓縮空氣衝擊，衝擊質量為100公克、直徑為3.2至4.8mm的撞擊下，在玻璃冰盾的保護下玻璃表面幾乎毫無損傷！</strong><br /><strong>-）本產品冰盾保護膜經過水與沙的混合狀態下進行10000次的往返測試無嚴重刮痕現象.</strong></p>
                                                <p><strong>*注意*</strong><br />外貼膜產品為消耗品，會因環境、氣候、使用者駕駛行為以及其他外在影響，而影響產品使用時效，一般情況下皆可達到1年以上使用期。</p>
                                                <h5><strong>Feature of Product:</strong></h5>
                                                <p><strong>Impact protection: Effective resistance to external impact</strong><br /><strong>Clear vision: Glare reduction rate up to 5%</strong><br /><strong>Coating effect: Coating-level water repellent effect on the surface improved</strong><br /><strong>Durability: Breaking strength 100 Pounds/Inch</strong></p>
                                              </div>
                                            )}

                                            {/* Tab 3: S6T介紹 */}
                                            {contentTab === 's6t' && (
                                              <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                                <h5><strong>冰盾超跑外貼膜S6T說明</strong></h5>
                                                <p><strong>GAMA冰盾外貼膜S6T是具有隔熱及防爆玻璃的外貼防護罩，它具有吸收極高的衝擊力特性，可以有效阻止在高速行駛下石子鈍器飛濺而引起的擋風玻璃破裂，提高車内人員的行駛安全！</strong></p>
                                                <p><strong>GAMA冰盾外貼膜S6T的表面硬塗層具有超强的防刮性能，能夠有效降低雨刷等物體對它磨損傷害，同時防止路邊危險物品衝擊造成的刮傷！</strong></p>
                                                <p><strong>特別說明此產品屬於消耗產品，表面防刮效果會隨使用方式、雨刷使用、化學藥劑沾黏及天候狀況自然衰退。</strong></p>
                                                <p><strong>GAMA冰盾外貼防爆膜非防彈膜，因此不保證車輛在跟車、競速、賽道、超車等情況下完全不會有任何破損.</strong></p>
                                                <h5><strong>產品定價: NT 2萬元整</strong></h5>
                                                <h5><strong>GAMA冰盾超跑玻璃盾甲數據</strong></h5>
                                                <p><strong>產品型號: 冰盾 S6T</strong><br /><strong>整支規格: 1.22m x 30m</strong><br /><strong>單車規格: 1.22m x 1.6m</strong><br /><strong>產品材質：柔性耐候PET</strong><br /><strong>產品施工: 四向收縮</strong><br /><strong>產品厚度: 6MIL</strong><br /><strong>塗層硬度: 7H</strong><br /><strong>產品隔熱: 95%</strong><br /><strong>產品透光: 90%</strong><br /><strong>隔熱效果: 熱焦耳BTU從2197降到35.6</strong></p>
                                                <h5><strong>產品特色:</strong></h5>
                                                <p><strong>衝擊防護：有效抵抗外力衝擊</strong><br /><strong>視野清晰：炫光降低率高達5%</strong><br /><strong>鍍膜效果：表面有鍍膜級撥水效果</strong><br /><strong>提升耐用：抗斷裂強度100pounds/inch</strong></p>
                                                <h5><strong>耐磨說明：</strong></h5>
                                                <p><strong>-）使用1cm小碎石進行模擬測試將冰盾貼在玻璃上並垂直固定，距離40cm的距離下使用壓縮空氣衝擊，衝擊質量為100公克、直徑為3.2至4.8mm的撞擊下，在玻璃冰盾的保護下玻璃表面幾乎毫無損傷！</strong><br /><strong>-）本產品冰盾保護膜經過水與沙的混合狀態下進行10000次的往返測試無嚴重刮痕現象.</strong></p>
                                                <p><strong>*注意*</strong><br />外貼膜產品為消耗品，會因環境、氣候、使用者駕駛行為以及其他外在影響，而影響產品使用時效，一般情況下皆可達到1年以上使用期。</p>
                                              </div>
                                            )}

                                            {/* Tab 4: 特性 */}
                                            {contentTab === 'features' && (
                                              <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                                <Image src="/assets/images/iceshield-s6feature.png" alt="前檔冰盾外貼隔熱特性" width={1156} height={1314} style={{ width: '100%', height: 'auto', marginBottom: '16px' }} />
                                                <Image src="/assets/images/iceshield-feature2.jpg" alt="冰盾特性2" width={1308} height={1310} style={{ width: '100%', height: 'auto', marginBottom: '16px' }} />
                                                <Image src="/assets/images/iceshield-feature3.jpg" alt="冰盾特性3" width={940} height={644} style={{ width: '100%', height: 'auto', marginBottom: '16px' }} />
                                                <p><strong>*注意*</strong><br />外貼膜產品為消耗品，會因環境、氣候、使用者駕駛行為以及其他外在影響，而影響產品使用時效，一般情況下皆可達到1年以上使用期。</p>
                                              </div>
                                            )}

                                            {/* Tab 5: 注意事項 */}
                                            {contentTab === 'notes' && (
                                              <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                                <h3>✅<strong>注意事項 :</strong></h3>
                                                <p><strong>1. 本活動由臺灣柯美GAMA線上方案配套，折價優惠及活動產品均由臺灣柯美主辦提供.</strong></p>
                                                <p><strong>2. GAMA隔熱紙預約專案須先完成線上刷卡金額，付款成功7天後，無法取消預約.(取消預約請聯絡官方客服)</strong></p>
                                                <p><strong>3. 施工完成，填寫電子保卡後，會安排寄出贈品.</strong></p>
                                                <p><strong>4.臺灣柯美股份有限公司保留以上活動內容修改之權益，並有權決定取消、終止、修改活動細項或暫停活動…等權利。敬請見諒!</strong></p>
                                                <p><strong>5. 若因遇不可抗力因素，活動將有延後舉辦或取消可能.</strong></p>
                                                <p><strong>6. 此活動入有任何其他未盡事宜，悉依主辦單位相關規定.</strong></p>
                                                <p><strong>7. 主辦單位保留擴大、取消或終止該活動之全部或其中任何一部份並對規則作出修改之權利.</strong></p>
                                                <p><strong>8. 活動如發生任何爭議修改，概以主辦單位之決定為準，無須事前通知.</strong></p>
                                              </div>
                                            )}

                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </section>
                                </div>
                              </div>
                            )}

                            {/* Additional Information Tab */}
                            {mainTab === 'info' && (
                              <div className="woocommerce-Tabs-panel panel entry-content wc-tab" role="tabpanel">
                                <h2>Additional information</h2>
                                <table className="woocommerce-product-attributes shop_attributes">
                                  <tbody>
                                    <tr>
                                      <th className="woocommerce-product-attributes-item__label">產品選擇</th>
                                      <td className="woocommerce-product-attributes-item__value">
                                        <p>S6 冰盾前檔外貼膜, S6T冰盾前檔外貼膜, S5冰盾前檔外貼膜, T5冰盾前檔外貼膜</p>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            )}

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
