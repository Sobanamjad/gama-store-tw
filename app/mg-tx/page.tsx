'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function MGTXPage() {
  const [quantity, setQuantity] = useState(1);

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

                    <div id="product-3256" className="product">
                      <div className="product-detail-wrapper">

                        {/* ── Gallery ── */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <span className="onsale">Sale!</span>
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image
                                src="/assets/images/mg-tx-main.jpg"
                                alt="GAMA MG車款天窗TX系列售價"
                                width={600}
                                height={410}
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
                              <span className="current-item">GAMA MG車款天窗TX系列售價</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">GAMA MG車款天窗TX系列售價</h1>

                          <p className="price">
                            <del aria-hidden="true">
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>18,000</bdi>
                              </span>
                            </del>
                            {' '}
                            <ins>
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>15,000</bdi>
                              </span>
                            </ins>
                          </p>

                          <form className="cart" onSubmit={handleSubmit}>
                            <div className="quantity">
                              <label className="screen-reader-text" htmlFor="quantity">
                                GAMA MG車款天窗TX系列售價 quantity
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
                            <button type="submit" className="single_add_to_cart_button button alt">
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

                            <div className="woocommerce-Tabs-panel panel entry-content wc-tab" role="tabpanel">
                              <h2>Description</h2>

                              <div className="elementor elementor-3256">

                                {/* Section 1: Title + price table image */}
                                <section className="elementor-section elementor-top-section">
                                  <div className="elementor-container elementor-column-gap-default">
                                    <div className="elementor-widget-wrap">
                                      <h1 className="product_title entry-title">GAMA MG車款天窗TX系列售價</h1>
                                      <Image
                                        src="/assets/images/mg-tx-price.png"
                                        alt="GAMA MG車款天窗TX系列售價表"
                                        width={1660}
                                        height={492}
                                        style={{ width: '100%', height: 'auto', margin: '16px 0' }}
                                      />
                                    </div>
                                  </div>
                                </section>

                                {/* Section 2: Notes text */}
                                <section className="elementor-section elementor-top-section">
                                  <div className="elementor-container elementor-column-gap-default">
                                    <div className="elementor-widget-wrap">
                                      <h4>
                                        <strong>🎯 產品保固登錄注意事項：</strong>
                                        請在完工7天內填寫電子保固和通知GAMA官方客服為您審核，這樣才能確保您的產品保固正式生效，感謝您的合作和支持！
                                      </h4>
                                      <h4>
                                        <strong>🎯 線上官網預約專屬優惠：</strong>
                                        我們的活動優惠僅適用於線上官網預約，請務必使用官方預約渠道以享受特別優惠。
                                      </h4>
                                      <h4>
                                        <strong>🎯 舊隔熱紙拆除工資：</strong>
                                        如需拆除舊隔熱紙，我們提供專業服務，費用為NT$2,000元。
                                      </h4>
                                      <h4>&nbsp;</h4>
                                      <h4>
                                        <strong>
                                          如欲了解更多活動詳情，請查詢官方網站 ➡️{' '}
                                          <a href="http://www.gama.tw/" style={{ color: '#0000ff' }}>www.gama.tw</a>
                                          {' '}或聯繫我們的線上客服：{' '}
                                          <a href="https://lin.ee/aoNxmIv" style={{ color: '#0000ff' }}>https://lin.ee/aoNxmIv</a>
                                        </strong>
                                      </h4>
                                      <h4>
                                        <strong>您也可以透過 Line@ 與我們聯繫，Line@ID:@gamagroup。</strong><br />
                                        <strong>感謝您對 GAMA 的支持，我們期待為您提供卓越的服務和產品！</strong>
                                      </h4>
                                      <h4>
                                        <strong>#GAMA #GAMA隔熱紙 #MG #優惠活動 #車窗隔熱 #MG車主首選 #MG汽車隔熱紙 #MG車主活動</strong>
                                      </h4>
                                    </div>
                                  </div>
                                </section>

                                {/* Section 3: Detail image */}
                                <section className="elementor-section elementor-top-section">
                                  <div className="elementor-container elementor-column-gap-default">
                                    <div className="elementor-widget-wrap">
                                      <Image
                                        src="/assets/images/mg-tx-detail.jpg"
                                        alt="GAMA MG天窗TX系列詳細說明"
                                        width={1015}
                                        height={1613}
                                        style={{ width: '100%', height: 'auto', marginTop: '20px' }}
                                      />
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
