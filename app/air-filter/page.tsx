'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

const GALLERY = [
  { src: '/assets/images/airfilter-main.jpg', w: 600, h: 642 },
  { src: '/assets/images/airfilter-06.jpg',   w: 600, h: 600 },
  { src: '/assets/images/airfilter-05.jpg',   w: 600, h: 600 },
  { src: '/assets/images/airfilter-04.jpg',   w: 600, h: 600 },
  { src: '/assets/images/airfilter-03.jpg',   w: 600, h: 600 },
  { src: '/assets/images/airfilter-02.jpg',   w: 600, h: 600 },
  { src: '/assets/images/airfilter-01.jpg',   w: 600, h: 600 },
];

export default function AirFilterPage() {
  const [selected, setSelected] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); alert('Added to cart!'); };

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
                    <div id="product-2242" className="product">
                      <div className="product-detail-wrapper">

                        {/* Gallery */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <span className="onsale">Sale!</span>
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image src={GALLERY[selected].src} alt="GAMA 特斯拉 Model Y/3 空氣濾網" width={GALLERY[selected].w} height={GALLERY[selected].h} className="wp-post-image" priority />
                            </div>
                          </figure>
                          <ol className="flex-control-nav flex-control-thumbs">
                            {GALLERY.map((img, idx) => (
                              <li key={idx} onClick={() => setSelected(idx)}>
                                <Image src={img.src} alt="" width={100} height={100} className={selected === idx ? 'flex-active' : ''} />
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* Summary */}
                        <div className="summary entry-summary">
                          <div className="breadcrumb-wrap">
                            <div className="breadcrumbs">
                              <span><Link href="/">GAMA線上商城</Link></span>{' > '}
                              <span><a href="/shop">Products</a></span>{' > '}
                              <span><a href="/product-category/gamacma">GAMA 汽車/機車百貨</a></span>{' > '}
                              <span className="current-item">GAMA 特斯拉 Model Y/3 空氣濾網</span>
                            </div>
                          </div>
                          <h1 className="product_title entry-title">GAMA 特斯拉 Model Y/3 空氣濾網</h1>
                          <p className="price">
                            <del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol">NT$</span>1,000</bdi></span></del>{' '}
                            <ins><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol">NT$</span>750</bdi></span></ins>
                          </p>
                          <form className="cart" onSubmit={handleSubmit}>
                            <div className="quantity">
                              <label className="screen-reader-text" htmlFor="quantity">quantity</label>
                              <input type="number" id="quantity" className="input-text qty text" step="1" min="1" name="quantity" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} title="Qty" size={4} />
                            </div>
                            <button type="submit" className="single_add_to_cart_button button alt">Add to cart</button>
                          </form>
                          <div className="product_meta">
                            <span className="posted_in">Category: <a href="/product-category/gamacma" rel="tag">GAMA 汽車/機車百貨</a></span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="row"><div className="col-12">
                        <div className="woocommerce-tabs wc-tabs-wrapper">
                          <ul className="tabs wc-tabs" role="tablist">
                            <li className="description_tab active" role="tab"><a href="#tab-description">Description</a></li>
                          </ul>
                          <div className="woocommerce-Tabs-panel panel entry-content wc-tab" role="tabpanel">
                            <h2>Description</h2>
                            <div className="elementor-widget-wrap">

                              {/* Specs — 2-column */}
                              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '20px' }}>
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                  <h2><strong>產品品牌: GAMA HEPA 活性碳 特斯拉專用濾網</strong></h2>
                                  <h2><strong>型　　號: Tesla Model 3/Y</strong></h2>
                                  <h2><strong>用　　途: 空氣過濾</strong></h2>
                                  <h2><strong>類　　型: 高效</strong></h2>
                                </div>
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                  <h2><strong>編　　織: 平紋</strong></h2>
                                  <h2><strong>單絲直徑: 35 (mm)</strong></h2>
                                  <h2><strong>產品尺寸: 244*142*28 (mm)</strong></h2>
                                  <h2><strong>適用範圍: 空氣淨化</strong></h2>
                                </div>
                              </div>

                              <hr style={{ margin: '20px 0' }} />

                              {/* Feature 1 — HEPA */}
                              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '20px', alignItems: 'center' }}>
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                  <h3>白色面的 HEPA13級濾紙過濾層</h3>
                                  <h3>對於空氣中PM2.5的顆粒物有著99.5%的吸附效率，可以有效去除甲醛，異味，吸附煙味，也具備抗菌抗病毒的功能，白色的濾芯沒有加膠線，降低了空氣阻力，有間隔更利於將空氣過濾的通暢度。</h3>
                                </div>
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                  <Image src="/assets/images/airfilter-06.jpg" alt="HEPA濾網" width={600} height={600} style={{ width: '100%', height: 'auto' }} />
                                </div>
                              </div>

                              {/* Feature 2 — Activated Carbon */}
                              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '20px', alignItems: 'center' }}>
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                  <Image src="/assets/images/airfilter-04.jpg" alt="活性碳濾網" width={600} height={600} style={{ width: '100%', height: 'auto' }} />
                                </div>
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                  <h3>採用優質煤柱活性碳層進行物理吸收及化學分解，活性炭顆粒是採用1100碘值的碳，空氣淨化率可達93%以上。建議可以安裝活性炭那一面在進風面。在側面也有增加了密封海綿，以防止漏氣。</h3>
                                </div>
                              </div>

                              {/* Product gallery images */}
                              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
                                {['/assets/images/airfilter-01.jpg', '/assets/images/airfilter-02.jpg', '/assets/images/airfilter-03.jpg', '/assets/images/airfilter-05.jpg'].map((src, i) => (
                                  <div key={i} style={{ flex: '1 1 calc(50% - 12px)', minWidth: '150px' }}>
                                    <Image src={src} alt={`空氣濾網${i + 1}`} width={600} height={600} style={{ width: '100%', height: 'auto' }} />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div></div>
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
