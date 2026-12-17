'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function N7Page() {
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

                    <div id="product-3172" className="product">
                      <div className="product-detail-wrapper">

                        {/* ── Gallery ── */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image
                                src="/assets/images/n7-main.jpg"
                                alt="納智捷 n7 車款隔熱膜專案，線上預約送好禮"
                                width={600}
                                height={276}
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
                              <span className="current-item">納智捷 n7 車款隔熱膜專案，線上預約送好禮。</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">
                            納智捷 n7 車款隔熱膜專案，線上預約送好禮。
                          </h1>
                          <p className="price">
                            <span className="woocommerce-Price-amount amount">
                              <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>2,000</bdi>
                            </span>
                          </p>

                          <form className="cart" onSubmit={handleSubmit}>
                            <div className="quantity">
                              <label className="screen-reader-text" htmlFor="quantity">
                                納智捷 n7 車款隔熱膜專案 quantity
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

                              <div className="elementor elementor-3172">

                                {/* Promo image */}
                                <section className="elementor-section elementor-top-section">
                                  <div className="elementor-container elementor-column-gap-default">
                                    <div className="elementor-widget-wrap">
                                      <Image
                                        src="/assets/images/n7-promo.jpg"
                                        alt="納智捷 n7 隔熱紙專案宣傳圖"
                                        width={1856}
                                        height={2083}
                                        style={{ width: '100%', height: 'auto' }}
                                      />
                                    </div>
                                  </div>
                                </section>

                                {/* Description text + images */}
                                <section className="elementor-section elementor-top-section">
                                  <div className="elementor-container elementor-column-gap-default">
                                    <div className="elementor-widget-wrap">

                                      <h4><strong>親愛的 n7 車主，您期待已久的時刻終於來臨了！現在，透過安裝 GAMA 各系列隔熱紙，為您心愛的 n7 打造全新感受，讓您的愛車更時尚、更舒適，開車變得更加愜意 🌟</strong></h4>

                                      <h4><strong>更令人振奮的是，現在購買 GAMA 隔熱紙不僅可以提升您車輛的品質，還可以獲得限量版 GAMA 眼鏡 🕶️ ！一次購物，兩份禮物，真是太划算了！</strong></h4>

                                      <h4><strong>千萬別錯過這個限時機會，讓您的 n7 更完美！立即預約施工，享受驚喜加碼贈品！🚀</strong></h4>

                                      <h4><strong>🎯 產品保固登錄注意事項：請在填寫數位保固資料時，務必上傳相關的消費明細或購買證明（例如發票收據），這樣才能確保您的產品保固生效。感謝您的合作和支持！</strong></h4>

                                      <h4><strong>🎯 線上官網預約專屬優惠：我們的活動優惠僅適用於線上官網預約，請務必使用官方預約渠道以享受特別優惠。</strong></h4>

                                      <p>
                                        <Image
                                          src="/assets/images/n7-desc1.jpg"
                                          alt="n7 隔熱紙方案說明1"
                                          width={1502}
                                          height={358}
                                          style={{ width: '100%', height: 'auto', margin: '16px 0' }}
                                        />
                                      </p>
                                      <p>
                                        <Image
                                          src="/assets/images/n7-desc2.jpg"
                                          alt="n7 隔熱紙方案說明2"
                                          width={1520}
                                          height={650}
                                          style={{ width: '100%', height: 'auto', margin: '16px 0' }}
                                        />
                                      </p>

                                      <h4>
                                        <strong>
                                          如欲了解更多活動詳情，請查詢官方網站 ➡️{' '}
                                          <a href="http://www.gama.tw/" style={{ color: '#0000ff' }}>www.gama.tw</a>{' '}
                                          或聯繫我們的線上客服：{' '}
                                          <a href="https://lin.ee/aoNxmIv" style={{ color: '#0000ff' }}>https://lin.ee/aoNxmIv</a>。
                                        </strong>
                                      </h4>

                                      <h4>
                                        <strong>您也可以透過 Line@ 與我們聯繫，Line@ID:@gamagroup。</strong><br />
                                        <strong>感謝您對 GAMA 的支持，我們期待為您提供卓越的服務和產品！</strong>
                                      </h4>

                                      <h4>
                                        <strong>#GAMA #GAMA隔熱紙 #納智捷n7 #優惠活動 #車窗隔熱 #納智捷n7車主首選 #納智捷n7汽車隔熱紙 #納智捷n7車主活動 #LUXGEN #n7 #LUXGEN n7</strong>
                                      </h4>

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
