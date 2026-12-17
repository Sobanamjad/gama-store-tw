'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

type ContentTab = 'plan' | 'features' | 'data';
type MainTab = 'description' | 'info';

const variations = [
  { id: 2267, car: '小型車款', front: '需要', body: '需要', regularPrice: 23000, salePrice: 14430 },
  { id: 2268, car: '小型車款', front: '需要', body: '不需要', regularPrice: 8000, salePrice: 4680 },
  { id: 2269, car: '小型車款', front: '不需要', body: '需要', regularPrice: 15000, salePrice: 9750 },
  { id: 2271, car: '中型車款', front: '需要', body: '需要', regularPrice: 27600, salePrice: 17000 },
  { id: 2272, car: '中型車款', front: '需要', body: '不需要', regularPrice: 9600, salePrice: 5600 },
  { id: 2273, car: '中型車款', front: '不需要', body: '需要', regularPrice: 18000, salePrice: 11400 },
];

export default function CSeriesPage() {
  const [mainTab, setMainTab] = useState<MainTab>('description');
  const [contentTab, setContentTab] = useState<ContentTab>('plan');
  const [quantity, setQuantity] = useState(1);
  const [carType, setCarType] = useState('');
  const [frontGlass, setFrontGlass] = useState('');
  const [bodyRear, setBodyRear] = useState('');

  const matchedVariation = variations.find(
    (v) => v.car === carType && v.front === frontGlass && v.body === bodyRear
  );

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matchedVariation) return alert('請選擇所有選項');
    alert(`Added to cart! Variation ID: ${matchedVariation.id}`);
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

                    <div id="product-2027" className="product">
                      <div className="product-detail-wrapper">

                        {/* ── Gallery ── */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <span className="onsale">Sale!</span>
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image
                                src="/assets/images/c-series-main.jpg"
                                alt="GAMA C系列專案"
                                width={600}
                                height={345}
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
                              <span><Link href="/">GAMA線上商城</Link></span>
                              {' > '}
                              <span><a href="/shop">Products</a></span>
                              {' > '}
                              <span><a href="/product-category/gamawft">GAMA 汽車隔熱紙</a></span>
                              {' > '}
                              <span className="current-item">GAMA C系列專案</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">GAMA C系列專案</h1>

                          <p className="price">
                            {matchedVariation ? (
                              <>
                                <del aria-hidden="true">
                                  <span className="woocommerce-Price-amount amount">
                                    <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{matchedVariation.regularPrice.toLocaleString()}</bdi>
                                  </span>
                                </del>
                                {' '}
                                <ins>
                                  <span className="woocommerce-Price-amount amount">
                                    <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{matchedVariation.salePrice.toLocaleString()}</bdi>
                                  </span>
                                </ins>
                              </>
                            ) : (
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>4,680 – <span className="woocommerce-Price-currencySymbol">NT$</span>17,000</bdi>
                              </span>
                            )}
                          </p>

                          {/* Variations form */}
                          <form className="variations_form cart" onSubmit={handleAddToCart}>
                            <table className="variations" cellSpacing={0} role="presentation">
                              <tbody>
                                <tr>
                                  <th className="label">
                                    <label htmlFor="car-type">車款(不含天窗)</label>
                                  </th>
                                  <td className="value">
                                    <select
                                      id="car-type"
                                      value={carType}
                                      onChange={(e) => setCarType(e.target.value)}
                                    >
                                      <option value="">Choose an option</option>
                                      <option value="小型車款">小型車款</option>
                                      <option value="中型車款">中型車款</option>
                                    </select>
                                  </td>
                                </tr>
                                <tr>
                                  <th className="label">
                                    <label htmlFor="front-glass">前檔</label>
                                  </th>
                                  <td className="value">
                                    <select
                                      id="front-glass"
                                      value={frontGlass}
                                      onChange={(e) => setFrontGlass(e.target.value)}
                                    >
                                      <option value="">Choose an option</option>
                                      <option value="需要">需要</option>
                                      <option value="不需要">不需要</option>
                                    </select>
                                  </td>
                                </tr>
                                <tr>
                                  <th className="label">
                                    <label htmlFor="body-rear">車身+後檔</label>
                                  </th>
                                  <td className="value">
                                    <select
                                      id="body-rear"
                                      value={bodyRear}
                                      onChange={(e) => setBodyRear(e.target.value)}
                                    >
                                      <option value="">Choose an option</option>
                                      <option value="需要">需要</option>
                                      <option value="不需要">不需要</option>
                                    </select>
                                  </td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="single_variation_wrap">
                              <div className="woocommerce-variation-add-to-cart variations_button">
                                <div className="quantity">
                                  <label className="screen-reader-text" htmlFor="quantity">
                                    GAMA C系列專案 quantity
                                  </label>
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
                                  className={`single_add_to_cart_button button alt${!matchedVariation ? ' disabled' : ''}`}
                                  disabled={!matchedVariation}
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
                              Category: <a href="/product-category/gamawft" rel="tag">GAMA 汽車隔熱紙</a>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* ── Tabs ── */}
                      <div className="row">
                        <div className="col-12">
                          <div className="woocommerce-tabs wc-tabs-wrapper">
                            <ul className="tabs wc-tabs" role="tablist">
                              <li
                                className={`description_tab${mainTab === 'description' ? ' active' : ''}`}
                                role="tab"
                                onClick={() => setMainTab('description')}
                              >
                                <a href="#tab-description">Description</a>
                              </li>
                              <li
                                className={`additional_information_tab${mainTab === 'info' ? ' active' : ''}`}
                                role="tab"
                                onClick={() => setMainTab('info')}
                              >
                                <a href="#tab-additional_information">Additional information</a>
                              </li>
                            </ul>

                            {/* Description Tab */}
                            {mainTab === 'description' && (
                              <div className="woocommerce-Tabs-panel panel entry-content wc-tab" role="tabpanel">
                                <h2>Description</h2>
                                <div className="elementor elementor-2027">
                                  <section className="elementor-section elementor-top-section">
                                    <div className="elementor-container elementor-column-gap-default">
                                      <div className="elementor-widget-wrap">
                                        <div className="elementor-tabs">

                                          {/* Inner tab titles */}
                                          <div className="elementor-tabs-wrapper" role="tablist">
                                            {(
                                              [
                                                ['plan', 'GAMA 虹膜C系列隔熱紙專案'],
                                                ['features', 'GAMA 虹膜C系列特性'],
                                                ['data', 'GAMA  C系列隔熱紙數據'],
                                              ] as [ContentTab, string][]
                                            ).map(([key, label]) => (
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
                                            {/* Tab 1: Plan */}
                                            {contentTab === 'plan' && (
                                              <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                                <h3><span style={{ color: '#0000ff' }}>✅<strong>線上預約專案 :</strong></span></h3>
                                                <p><span style={{ color: '#333333' }}><strong>官網限定，即日起線上預約C系列專案。</strong></span></p>
                                                <h3><span style={{ color: '#0000ff' }}><strong>✅活動日期 :</strong></span></h3>
                                                <p><span style={{ color: '#333333' }}><strong>2026開始，訂購刷卡方案請與GAMA小編聯繫.</strong></span></p>
                                                <h3><span style={{ color: '#0000ff' }}>✅<strong>線上小編 :</strong></span></h3>
                                                <p><span style={{ color: '#333333' }}><strong>https://lin.ee/Ym3jNGO</strong></span></p>
                                                <h3><span style={{ color: '#333333' }}><strong>✅<span style={{ color: '#0000ff' }}>專案內容 :</span></strong></span></h3>
                                                <p><span style={{ color: '#333333' }}><strong>1. 車主指定GAMA隔熱紙方案，並完成線上刷卡預定車主.</strong></span></p>
                                                <p><span style={{ color: '#333333' }}><strong>可享有優先排定施工時間和地點.</strong></span></p>
                                                <h3><span style={{ color: '#0000ff' }}>✅<strong>注意事項 :</strong></span></h3>
                                                <p><span style={{ color: '#333333' }}><strong>1. GAMA隔熱紙線上預約專案須先完成線上刷卡預付金額，付款成功7天後，無法取消預約.(取消預約請聯絡官方客服)</strong></span></p>
                                                <p><span style={{ color: '#333333' }}><strong>2.臺灣柯美股份有限公司保留以上活動內容修改之權益，並有權決定取消、終止、修改活動細項或暫停活動…等權利。敬請見諒!</strong></span></p>
                                                <p><span style={{ color: '#333333' }}><strong>3. 若因遇不可抗力因素，活動將有延後舉辦或取消可能.</strong></span></p>
                                                <p><span style={{ color: '#333333' }}><strong>4. 此活動入有任何其他未盡事宜，悉依主辦單位相關規定.</strong></span></p>
                                                <p><span style={{ color: '#333333' }}><strong>5. 主辦單位保留擴大、取消或終止該活動之全部或其中任何一部份並對規則作出修改之權利.</strong></span></p>
                                                <p><span style={{ color: '#333333' }}><strong>6. 活動如發生任何爭議修改，概以主辦單位之決定為準，無須事前通知.</strong></span></p>
                                                <p><strong><span style={{ color: '#000000' }}>7. 此方案不含天窗，且不適用於KIA、MG、特斯拉車款.</span></strong></p>
                                              </div>
                                            )}

                                            {/* Tab 2: Features */}
                                            {contentTab === 'features' && (
                                              <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                                <p><span style={{ color: '#000000' }}>✅GAMA隔熱紙翠鑽C系列神秘黑隔熱紙，運用了獨特奈米碳黑科技，將奈米化的無機奈米碳顆粒材料，混合兩款不同的奈米顆粒均勻塗佈在薄膜面上，不影響隔熱紙的清晰度並有效阻隔熱能的穿透，提高玻璃防爆效果，讓行駛更佳安全舒適。</span></p>
                                                <p><span style={{ color: '#000000' }}>✅產品特點：</span><br />
                                                  <span style={{ color: '#000000' }}>* 高達90～95%的超高紅外線阻隔效果及隔絕紫外線效果高達99%，有效守護肌膚健康，並減緩汽車皮件等內裝變質。</span><br />
                                                  <span style={{ color: '#000000' }}>* 運用超精密的日本塗佈機器及獨特塗佈技術，製造出高清晰低霧度的高規格產品。</span><br />
                                                  <span style={{ color: '#000000' }}>* 奈米陶瓷隔熱不含金屬材質，不影響手機訊號、GPS、eTag、門禁系統等電子訊號。</span></p>
                                                <p><span style={{ color: '#000000' }}>* 運用特殊虹膜聚焦創新科技，特殊虹膜科技達到高隱密高隔熱的超越效果！</span></p>
                                                <p><span style={{ color: '#000000' }}>✅GAMA C series ceramic window film uses unique nano-carbon technology to mix nano-sized inorganic nano-carbon particle materials and mix with two different nano-particles to evenly coat the film surface, it does not affect the clarity of the window film and effectively blocks the penetration of heat energy, improves the explosion-proof effect of the glass, makes safer and more comfortable.</span></p>
                                                <p><span style={{ color: '#000000' }}>✅Features:</span></p>
                                                <p><span style={{ color: '#000000' }}>* Up to 90-95% ultra-high infrared blocking effect and up to 99% ultraviolet blocking effect, effectively protecting skin health, and slow down the deterioration of interior decoration leather.</span></p>
                                                <p><span style={{ color: '#000000' }}>* Using ultra-precise Japanese coating machines and unique coating technology to produce high-spec products with high clarity and low haze.</span></p>
                                                <p><span style={{ color: '#000000' }}>* Nano-ceramic heat insulation does not contain metal materials, and does not affect electronic signals such as mobile phone signals, GPS, eTag, and access control systems.</span></p>
                                                <p><span style={{ color: '#000000' }}>* Using special iris technology to focus on innovative technology, the special iris technology achieves the transcendent effect of high privacy and high heat insulation!</span></p>
                                              </div>
                                            )}

                                            {/* Tab 3: Data */}
                                            {contentTab === 'data' && (
                                              <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                                <Image
                                                  src="/assets/images/c-series-data.jpg"
                                                  alt="GAMA C系列隔熱紙數據"
                                                  width={1518}
                                                  height={1080}
                                                  style={{ width: '100%', height: 'auto' }}
                                                />
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </section>

                                  {/* YouTube video */}
                                  <section className="elementor-section elementor-top-section" style={{ marginTop: '30px' }}>
                                    <div className="elementor-container">
                                      <div className="elementor-widget-wrap">
                                        <div className="elementor-wrapper elementor-open-inline" style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
                                          <iframe
                                            className="elementor-video"
                                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                                            src="https://www.youtube.com/embed/ugHHTQ6O66E?loop=1"
                                            title="翠光隔熱紙C30+C10全車GAMA隔熱紙"
                                            frameBorder={0}
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowFullScreen
                                          />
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
                                      <th className="woocommerce-product-attributes-item__label">車款(不含天窗)</th>
                                      <td className="woocommerce-product-attributes-item__value"><p>小型車款, 中型車款</p></td>
                                    </tr>
                                    <tr>
                                      <th className="woocommerce-product-attributes-item__label">前檔</th>
                                      <td className="woocommerce-product-attributes-item__value"><p>需要, 不需要</p></td>
                                    </tr>
                                    <tr>
                                      <th className="woocommerce-product-attributes-item__label">車身+後檔</th>
                                      <td className="woocommerce-product-attributes-item__value"><p>需要, 不需要</p></td>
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
