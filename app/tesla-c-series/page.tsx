'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function TeslaCSeriesPage() {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = (e: React.FormEvent) => {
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

                    <div id="product-4173" className="product">
                      <div className="product-detail-wrapper">

                        {/* ── Gallery ── */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <span className="onsale">Sale!</span>
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image
                                src="/assets/images/tesla-promo-1-600x600.png"
                                alt="GAMA TESLA 特斯拉專屬C系列隔熱紙優惠專案"
                                width={600}
                                height={600}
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
                              <span className="current-item">GAMA TESLA 特斯拉專屬C系列隔熱紙優惠專案</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">
                            GAMA TESLA <br />特斯拉專屬C系列隔熱紙優惠專案
                          </h1>

                          <p className="price">
                            <del aria-hidden="true">
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>13,000</bdi>
                              </span>
                            </del>
                            {' '}
                            <ins>
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>9,999</bdi>
                              </span>
                            </ins>
                          </p>

                          <form className="cart" onSubmit={handleAddToCart}>
                            <div className="quantity">
                              <label className="screen-reader-text" htmlFor="quantity">
                                GAMA TESLA 特斯拉專屬C系列隔熱紙優惠專案 quantity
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
                              name="add-to-cart"
                              value="4173"
                              className="single_add_to_cart_button button alt"
                            >
                              Add to cart
                            </button>
                          </form>

                          <div className="product_meta">
                            <span className="posted_in">
                              Category:{' '}
                              <a href="/product-category/gamawft" rel="tag">GAMA 汽車隔熱紙</a>
                            </span>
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

                            <div
                              className="woocommerce-Tabs-panel woocommerce-Tabs-panel--description panel entry-content wc-tab"
                              id="tab-description"
                              role="tabpanel"
                            >
                              <h2>Description</h2>

                              <div className="elementor elementor-4173">
                                {/* Banner image */}
                                <section className="elementor-section elementor-top-section">
                                  <div className="elementor-container">
                                    <div className="elementor-widget-wrap">
                                      <Image
                                        src="/assets/images/tesla-banner.jpg"
                                        alt="GAMA Tesla Banner"
                                        width={1376}
                                        height={768}
                                        style={{ width: '100%', height: 'auto' }}
                                      />
                                    </div>
                                  </div>
                                </section>

                                {/* Description text */}
                                <section className="elementor-section elementor-top-section">
                                  <div className="elementor-container">
                                    <div className="elementor-widget-wrap">

                                      <h1><span style={{ color: '#0000ff' }}><strong>活動說明</strong></span></h1>
                                      <p><span style={{ color: '#333333' }}>Tesla Model 3、Model Y 車主看過來！</span><br />
                                        <span style={{ color: '#333333' }}>GAMA 特別推出特斯拉專屬隔熱紙優惠專案，指定採用 GAMA C 系列隔熱紙，針對前擋風玻璃及左右前側窗提供專屬優惠，讓車主在兼顧隔熱、防曬與行車視野的同時，也能替愛車升級舒適的駕駛環境。</span></p>
                                      <p><span style={{ color: '#333333' }}>即日起透過 GAMA 官方網站完成線上預約及刷卡付款，即可參加特斯拉限定專案，享有專案優惠價格，更可優先安排施工時間與地點。</span></p>

                                      <table className="tesla-info-table">
                                        <tbody>
                                          <tr>
                                            <td><strong>適用車款</strong></td>
                                            <td>Tesla Model 3、Tesla Model Y</td>
                                          </tr>
                                          <tr>
                                            <td><strong>指定產品</strong></td>
                                            <td>GAMA C 系列隔熱紙</td>
                                          </tr>
                                          <tr>
                                            <td><strong>施工範圍</strong></td>
                                            <td>前擋風玻璃＋左右前側窗</td>
                                          </tr>
                                          <tr>
                                            <td><strong>專案優惠價</strong></td>
                                            <td><strong><span style={{ color: '#ff0000' }}>NT$9,999</span></strong></td>
                                          </tr>
                                        </tbody>
                                      </table>

                                      <h2>✅ <span style={{ color: '#0000ff' }}>隔熱紙規格介紹</span></h2>
                                      <p><span style={{ color: '#333333' }}>GAMA C 系列針對不同車窗位置，提供適合的透視率配置。前擋風玻璃採用 <strong>C70 型號</strong>，透視率達 70%，隔紅外線率 90–95%、隔紫外線率 99%；左右兩側車窗則搭配 <strong>C45 型號</strong>，透視率為 45%，同樣具備 90–95% 隔紅外線率及 99% 隔紫外線率，並提供 73% 總太陽能阻隔率（TSER）。</span></p>

                                      <table className="tesla-spec-table">
                                        <thead>
                                          <tr>
                                            <td><strong>規格項目</strong></td>
                                            <td><strong>前檔 C70</strong></td>
                                            <td><strong>左右側窗 C45</strong></td>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          <tr>
                                            <td><strong>透視率 VLT</strong></td>
                                            <td>71%</td>
                                            <td>45%</td>
                                          </tr>
                                          <tr>
                                            <td><strong>隔紅外線率 IRR</strong></td>
                                            <td>90-95%</td>
                                            <td>90-95%</td>
                                          </tr>
                                          <tr>
                                            <td><strong>隔紫外線率 UV</strong></td>
                                            <td>99%</td>
                                            <td>99%</td>
                                          </tr>
                                          <tr>
                                            <td><strong>總太陽能阻隔率 TSER</strong></td>
                                            <td>69%</td>
                                            <td>73%</td>
                                          </tr>
                                        </tbody>
                                      </table>

                                      <Image
                                        src="/assets/images/tesla-promo-2.png"
                                        alt="GAMA Tesla 規格與預約"
                                        width={1200}
                                        height={1200}
                                        style={{ width: '100%', height: 'auto', marginTop: '20px' }}
                                      />

                                      <h2>✅ <span style={{ color: '#0000ff' }}>線上預約專案</span></h2>
                                      <p><span style={{ color: '#333333' }}>官網限定！即日起開放 Tesla Model 3、Model Y 車主線上預約 GAMA C 系列隔熱紙專案。<br />
                                        指定前檔加左右前側窗施工方案，專案優惠價只要 <span style={{ color: '#ff0000' }}>NT$9,999！</span></span></p>

                                      <h2>✅ <span style={{ color: '#0000ff' }}>活動日期</span></h2>
                                      <p><span style={{ color: '#333333' }}>即日起開放預約。如需訂購及刷卡方案相關資訊，請洽詢 GAMA 線上小編。</span></p>

                                      <h2>✅ <span style={{ color: '#0000ff' }}>線上小編</span></h2>
                                      <p><span style={{ color: '#333333' }}>官方 LINE 預約及活動諮詢：</span></p>
                                      <p><a href="https://lin.ee/Ym3jNGO" style={{ color: '#008000' }}>https://lin.ee/Ym3jNGO</a></p>

                                      <h2>✅ <span style={{ color: '#0000ff' }}>專案內容</span></h2>
                                      <ol>
                                        <li><span style={{ color: '#333333' }}>Tesla Model 3、Model Y 車主指定 GAMA C 系列隔熱紙方案，並完成線上刷卡預約付款。</span></li>
                                        <li><span style={{ color: '#333333' }}>完成預約及付款程序後，可享有優先安排施工時間與地點的服務。</span></li>
                                        <li><span style={{ color: '#333333' }}>本專案施工範圍為前擋風玻璃及左右前側窗，專案優惠價 NT$9,999。</span></li>
                                      </ol>

                                      <h2>✅ <span style={{ color: '#0000ff' }}>注意事項</span></h2>
                                      <ol>
                                        <li><span style={{ color: '#333333' }}>GAMA 隔熱紙線上預約專案須先完成線上刷卡預付款項。付款成功滿 7 天後，恕無法取消預約；如需取消預約，請聯絡官方客服辦理。</span></li>
                                        <li><span style={{ color: '#333333' }}>臺灣柯美股份有限公司保留本活動內容修改之權利，並有權決定取消、終止、修改活動細項或暫停活動，敬請見諒。</span></li>
                                        <li><span style={{ color: '#333333' }}>如遇不可抗力因素，主辦單位保留延後舉辦或取消活動之權利。</span></li>
                                        <li><span style={{ color: '#333333' }}>本活動如有任何未盡事宜，悉依主辦單位相關規定辦理。</span></li>
                                        <li><span style={{ color: '#333333' }}>主辦單位保留擴大、取消或終止本活動全部或部分內容，以及修改活動規則之權利。</span></li>
                                        <li><span style={{ color: '#333333' }}>活動如發生任何爭議，悉依主辦單位最終公告及相關規定辦理。</span></li>
                                      </ol>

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
