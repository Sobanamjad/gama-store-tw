'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

type ContentTab = 'spec' | 'intro' | 'features' | 'notes';
type MainTab = 'description' | 'info';

const CONTENT_TABS: { key: ContentTab; label: string }[] = [
  { key: 'spec',     label: '產品規格' },
  { key: 'intro',    label: '冰盾隔熱膜介紹' },
  { key: 'features', label: '冰盾外貼隔熱特性' },
  { key: 'notes',    label: '注意事項' },
];

const variations = [
  { id: 2190, label: '小型天窗 (152CM * 65CM) 內',   regularPrice: 5000,  salePrice: 4000  },
  { id: 2191, label: '中型天窗 (152CM * 156CM) 內',  regularPrice: 9000,  salePrice: 8000  },
  { id: 2192, label: '大型天窗 (152CM * 170CM) 內',  regularPrice: 12000, salePrice: 10000 },
  { id: 2193, label: 'Model 3 前天窗',               regularPrice: 5000,  salePrice: 4000  },
  { id: 2194, label: 'Model 3 後天窗+後檔',           regularPrice: 10000, salePrice: 9000  },
  { id: 2195, label: 'Model 3 全車天窗',              regularPrice: 12000, salePrice: 11000 },
  { id: 2196, label: 'Model Y 天窗',                 regularPrice: 10000, salePrice: 8000  },
  { id: 2197, label: 'Model Y 天窗+後檔',             regularPrice: 12000, salePrice: 11000 },
  { id: 2198, label: 'MG 天窗 (152CM * 122CM)',      regularPrice: 9000,  salePrice: 8000  },
  { id: 2199, label: 'EV6 天窗 (152CM * 122CM)',     regularPrice: 9000,  salePrice: 8000  },
  { id: 2200, label: '納智捷n7 (125CM * 85CM)',      regularPrice: 7000,  salePrice: 6000  },
];

export default function IceShieldSunroofPage() {
  const [mainTab, setMainTab]       = useState<MainTab>('description');
  const [contentTab, setContentTab] = useState<ContentTab>('spec');
  const [quantity, setQuantity]     = useState(1);
  const [selected, setSelected]     = useState('');

  const matched = variations.find((v) => v.label === selected);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matched) return alert('請選擇天窗型式');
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

                    <div id="product-1857" className="product">
                      <div className="product-detail-wrapper">

                        {/* ── Gallery ── */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <span className="onsale">Sale!</span>
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image
                                src="/assets/images/iceshield-sunroof-main.jpg"
                                alt="GAMA 冰盾天窗外貼隔熱線上預約"
                                width={600}
                                height={484}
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
                              <span className="current-item">GAMA 冰盾天窗外貼隔熱 線上預約</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">
                            GAMA 冰盾天窗外貼隔熱<br />線上預約
                          </h1>

                          <p className="price">
                            {matched ? (
                              <>
                                <del aria-hidden="true">
                                  <span className="woocommerce-Price-amount amount">
                                    <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{matched.regularPrice.toLocaleString()}</bdi>
                                  </span>
                                </del>
                                {' '}
                                <ins>
                                  <span className="woocommerce-Price-amount amount">
                                    <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{matched.salePrice.toLocaleString()}</bdi>
                                  </span>
                                </ins>
                              </>
                            ) : (
                              <>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>4,000</bdi>
                                </span>
                                {' – '}
                                <span className="woocommerce-Price-amount amount">
                                  <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>11,000</bdi>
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
                                    <label htmlFor="sunroof-select">天窗型式</label>
                                  </th>
                                  <td className="value">
                                    <select
                                      id="sunroof-select"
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
                                <div className="elementor elementor-1857">
                                  <section className="elementor-section elementor-top-section">
                                    <div className="elementor-container elementor-column-gap-default">
                                      <div className="elementor-widget-wrap">
                                        <div className="elementor-tabs">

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
                                                <Image src="/assets/images/iceshield-sunroof-spec1.jpg" alt="產品規格1" width={2560} height={2368} style={{ width: '100%', height: 'auto', marginBottom: '12px' }} />
                                                <Image src="/assets/images/iceshield-sunroof-spec2.jpg" alt="產品規格2" width={2560} height={2367} style={{ width: '100%', height: 'auto', marginBottom: '12px' }} />
                                                <Image src="/assets/images/iceshield-sunroof-spec3.jpg" alt="產品規格3" width={2560} height={2367} style={{ width: '100%', height: 'auto', marginBottom: '12px' }} />
                                                <p><strong>*注意*</strong><br />外貼膜產品為消耗品，會因環境、氣候、使用者駕駛行為以及其他外在影響，而影響產品使用時效，一般情況下皆可達到1年以上使用期。</p>
                                              </div>
                                            )}

                                            {/* Tab 2: 冰盾隔熱膜介紹 */}
                                            {contentTab === 'intro' && (
                                              <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                                <h3><strong>TPU S7 冰盾隔熱盾甲</strong></h3>
                                                <p><strong>產品：GAMA冰盾天窗隔熱外貼膜<br />產品材質：TPU材質<br />產品規格：1.52米*15米<br />產品顏色：淺藍/淺黑<br />產品厚度: 7MIL<br />產品性能：紅外線99 % 紫外線99% 透視率75%<br />產品功能：高隔熱 超強防爆 超強抗腐 超強抗黃變持久耐用 雙塗層 熱修復 增亮 抗污 抗寒</strong></p>
                                                <h5><strong>產品特色</strong></h5>
                                                <p><strong>衝擊防護：有效抵抗外力衝擊<br />視野清晰：炫光降低率高達5%<br />鍍膜效果：表面有鍍膜級撥水效果<br />提升耐用：抗斷裂強度100pounds/inch</strong></p>
                                                <h5><strong>耐磨說明：</strong></h5>
                                                <p><strong>-）使用1cm小碎石進行模擬測試將冰盾貼在玻璃上並垂直固定，距離40cm的距離下使用壓縮空氣衝擊，衝擊質量為100公克、直徑為3.2至4.8mm的撞擊下，在玻璃冰盾的保護下玻璃表面幾乎毫無損傷！<br />-）本產品冰盾保護膜經過水與沙的混合狀態下進行10000次的往返測試無嚴重刮痕現象.<br />*注意*<br />外貼膜產品為消耗品，會因環境、氣候、使用者駕駛行為以及其他外在影響，而影響產品使用時效，一般情況下皆可達到1年以上使用期。</strong></p>
                                                <h5><strong>Feature of Product: TPU-S7</strong></h5>
                                                <p><strong>1. High abrasion and impact resistance Impact protection<br />2. Cold resistance: withstand low temperature under -35℃<br />3. High temperature resistance: withstand high temperature above 120 ℃<br />4. Mechanical properties well: good bearing capacity and impact resistance<br />5. Oil resistance, water resistance, special depending on the type of TPU<br />6. Oxidation resistance well, super explosion-proof, super anti-corrosion, super anti-yellowing<br />7. High workability: can be processed by common processing methods<br />8. Wide range of hardness: increasing hardness still has good elasticity and toughness</strong></p>
                                                <h5><strong>Wear-resistant Description:</strong></h5>
                                                <p><strong>-) Use 1cm small gravel to carry out a simulation test and fix the TPU on the glass vertically. At a distance of 40cm, use compressed air to impact. The impact mass is 100 grams and the diameter is 3.2 to 4.8mm. Under the impact, under the protection of TPU glass There is almost no damage to the lower glass surface!<br />-) The TPU protective film of this product has undergone 10,000 round-trip tests under the mixed state of water and sand without serious scratches.<br />-) Thermal Effects: Thermal Joule BTU reduced from 2197 to 35.6</strong></p>
                                              </div>
                                            )}

                                            {/* Tab 3: 冰盾外貼隔熱特性 */}
                                            {contentTab === 'features' && (
                                              <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                                <Image src="/assets/images/iceshield-sunroof-main.jpg" alt="冰盾外貼隔熱特性" width={600} height={484} style={{ width: '100%', height: 'auto', marginBottom: '12px' }} />
                                                <Image src="/assets/images/iceshield-sunroof-feature.jpg" alt="冰盾特性說明" width={940} height={644} style={{ width: '100%', height: 'auto', marginBottom: '12px' }} />
                                                <p><strong>*注意*</strong><br />外貼膜產品為消耗品，會因環境、氣候、使用者駕駛行為以及其他外在影響，而影響產品使用時效，一般情況下皆可達到1年以上使用期。</p>
                                              </div>
                                            )}

                                            {/* Tab 4: 注意事項 */}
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
                                      <th className="woocommerce-product-attributes-item__label">天窗型式</th>
                                      <td className="woocommerce-product-attributes-item__value">
                                        <p>小型天窗 (152CM * 65CM) 內, 中型天窗 (152CM * 156CM) 內, 大型天窗 (152CM * 170CM) 內, Model 3 前天窗, Model 3 後天窗+後檔, Model 3 全車天窗, Model Y 天窗, Model Y 天窗+後檔, MG 天窗 (152CM * 122CM), EV6 天窗 (152CM * 122CM), 納智捷n7 (125CM * 85CM)</p>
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
