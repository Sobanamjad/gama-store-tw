'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

type ContentTab = 'intro' | 'install';

const TABS: { key: ContentTab; label: string }[] = [
  { key: 'intro',   label: '產品介紹' },
  { key: 'install', label: '安裝說明' },
];

const GALLERY = [
  { src: '/assets/images/sunshade-main.jpg',  w: 600, h: 770 },
  { src: '/assets/images/sunshade-3.jpg',     w: 600, h: 600 },
  { src: '/assets/images/sunshade-intro1.jpg', w: 600, h: 816 },
  { src: '/assets/images/sunshade-intro2.jpg', w: 600, h: 1106 },
];

export default function SunshadePage() {
  const [selectedImg, setSelectedImg] = useState(0);
  const [contentTab, setContentTab] = useState<ContentTab>('intro');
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
                    <div id="product-2305" className="product">
                      <div className="product-detail-wrapper">

                        {/* Gallery */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <span className="onsale">Sale!</span>
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image src={GALLERY[selectedImg].src} alt='GAMA 特斯拉 Model Y 天窗冰盾遮陽簾' width={GALLERY[selectedImg].w} height={GALLERY[selectedImg].h} className="wp-post-image" priority />
                            </div>
                          </figure>
                          <ol className="flex-control-nav flex-control-thumbs">
                            {GALLERY.map((img, idx) => (
                              <li key={idx} onClick={() => setSelectedImg(idx)}>
                                <Image src={img.src} alt="" width={100} height={100} className={selectedImg === idx ? 'flex-active' : ''} />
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
                              <span className="current-item">GAMA 特斯拉 Model Y &ldquo;天窗冰盾遮陽簾&rdquo;</span>
                            </div>
                          </div>
                          <h1 className="product_title entry-title">
                            GAMA 特斯拉 Model Y &ldquo;天窗冰盾遮陽簾&rdquo;
                          </h1>
                          <p className="price">
                            <del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol">NT$</span>11,000</bdi></span></del>{' '}
                            <ins><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol">NT$</span>8,500</bdi></span></ins>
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
                                  <h3><strong>產品名稱: 天窗冰盾遮陽簾</strong></h3>
                                  <h3><strong>品　　牌: GAMA</strong></h3>
                                  <h3><strong>適用車款: 特斯拉 Tesla Model Y</strong></h3>
                                  <h3><strong>產品型式: 崁入式</strong></h3>
                                </div>
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                  <h3><strong>適用部位: 天窗</strong></h3>
                                  <h3><strong>產品顏色: 純色</strong></h3>
                                  <h3><strong>產品風格: 簡約風格</strong></h3>
                                  <h3><strong>寄送包裝: 箱裝</strong></h3>
                                </div>
                              </div>

                              <p><strong>*購買此產品者為自行安裝，如需施工單位協助安裝，需另外支付施工費用1500元</strong><br />
                              <strong>*預約安裝請加入搜尋Line ID: <a href="https://lin.ee/aoNxmIv" style={{ color: '#0000ff' }}>@gamagroup</a></strong></p>

                              <hr style={{ margin: '20px 0' }} />

                              {/* Inner tabs */}
                              <div className="elementor-tabs">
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

                                  {/* Tab 1: 產品介紹 */}
                                  {contentTab === 'intro' && (
                                    <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                      <Image src="/assets/images/sunshade-3.jpg" alt="天窗遮陽簾產品" width={800} height={800} style={{ width: '100%', maxWidth: '500px', height: 'auto', margin: '0 auto 16px', display: 'block' }} />
                                      <Image src="/assets/images/sunshade-intro1.jpg" alt="天窗遮陽簾介紹1" width={912} height={1240} style={{ width: '100%', height: 'auto', marginBottom: '12px' }} />
                                      <Image src="/assets/images/sunshade-intro2.jpg" alt="天窗遮陽簾介紹2" width={654} height={1206} style={{ width: '100%', height: 'auto', marginBottom: '12px' }} />
                                      <Image src="/assets/images/sunshade-intro3.jpg" alt="天窗遮陽簾介紹3" width={898} height={1184} style={{ width: '100%', height: 'auto', marginBottom: '12px' }} />

                                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '16px 0' }}>
                                        <div style={{ flex: 1, minWidth: '150px' }}>
                                          <Image src="/assets/images/sunshade-detail2.jpg" alt="細節1" width={1017} height={1024} style={{ width: '100%', height: 'auto' }} />
                                        </div>
                                        <div style={{ flex: 1, minWidth: '150px' }}>
                                          <Image src="/assets/images/sunshade-detail1.jpg" alt="細節2" width={1024} height={1024} style={{ width: '100%', height: 'auto' }} />
                                        </div>
                                      </div>
                                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '16px 0' }}>
                                        <div style={{ flex: 1, minWidth: '150px' }}>
                                          <Image src="/assets/images/sunshade-detail3.jpg" alt="細節3" width={1024} height={1022} style={{ width: '100%', height: 'auto' }} />
                                        </div>
                                        <div style={{ flex: 1, minWidth: '150px' }}>
                                          <Image src="/assets/images/sunshade-detail4.jpg" alt="細節4" width={1024} height={1022} style={{ width: '100%', height: 'auto' }} />
                                        </div>
                                      </div>
                                      <Image src="/assets/images/sunshade-detail5.jpg" alt="遮陽簾全圖" width={1102} height={1102} style={{ width: '100%', height: 'auto', margin: '12px 0' }} />
                                      <Image src="/assets/images/sunshade-banner.jpg" alt="冰盾遮陽簾橫幅" width={1280} height={918} style={{ width: '100%', height: 'auto' }} />
                                    </div>
                                  )}

                                  {/* Tab 2: 安裝說明 */}
                                  {contentTab === 'install' && (
                                    <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                      <Image src="/assets/images/sunshade-install1.jpg" alt="安裝說明1" width={966} height={1366} style={{ width: '100%', height: 'auto', marginBottom: '12px' }} />
                                      <Image src="/assets/images/sunshade-install2.jpg" alt="安裝說明2" width={966} height={1368} style={{ width: '100%', height: 'auto', marginBottom: '12px' }} />
                                      <Image src="/assets/images/sunshade-install3.jpg" alt="安裝說明3" width={962} height={1366} style={{ width: '100%', height: 'auto' }} />
                                    </div>
                                  )}

                                </div>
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
