'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function GTX5LPage() {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const images = [
    '/assets/images/5l-white-600x595.png',
    '/assets/images/5lw-600x600.jpg',
    '/assets/images/5lw2-600x600.jpg',
    '/assets/images/5lw3-600x600.jpg',
    '/assets/images/5lw4-600x600.jpg',
  ];

  const thumbs = [
    '/assets/images/5l-white-100x100.png',
    '/assets/images/5lw-100x100.jpg',
    '/assets/images/5lw2-100x100.jpg',
    '/assets/images/5lw3-100x100.jpg',
    '/assets/images/5lw4-100x100.jpg',
  ];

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
                    <div id="product-gtx5l" className="product type-product status-publish instock sale">
                      <div className="product-detail-wrapper">

                        {/* Sale Badge */}
                        <span className="onsale">Sale!</span>

                        {/* Gallery */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images woocommerce-product-gallery--columns-4 images">
                          <div className="flex-viewport">
                            <figure className="woocommerce-product-gallery__wrapper">
                              <div className="woocommerce-product-gallery__image flex-active-slide">
                                <Image
                                  src={images[activeImage]}
                                  alt="GAMA機車電池 GTX5L-BS"
                                  width={600}
                                  height={600}
                                  className="wp-post-image"
                                  priority
                                />
                              </div>
                            </figure>
                          </div>
                          <ol className="flex-control-nav flex-control-thumbs">
                            {thumbs.map((thumb, i) => (
                              <li key={i}>
                                <Image
                                  src={thumb}
                                  alt={`GTX5L image ${i + 1}`}
                                  width={100}
                                  height={100}
                                  className={i === activeImage ? 'flex-active' : ''}
                                  style={{ cursor: 'pointer' }}
                                  onClick={() => setActiveImage(i)}
                                />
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
                              <span className="current-item">GAMA機車電池 GTX5L-BS 5號電池</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">台灣機車電池5號GAMA電池全新GAMA機車電池 GTX5L-BS機車5號電池5號電瓶免加水電池機車電池全新GAMA電池</h1>

                          <p className="price">
                            <del aria-hidden="true">
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>680</bdi>
                              </span>
                            </del>{' '}
                            <ins>
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>420</bdi>
                              </span>
                            </ins>
                          </p>

                          <form className="cart" onSubmit={handleSubmit}>
                            <div className="quantity">
                              <label className="screen-reader-text" htmlFor="quantity_gtx5l">
                                GTX5L quantity
                              </label>
                              <input
                                type="number"
                                id="quantity_gtx5l"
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
                              加入購物車
                            </button>
                          </form>

                          <div className="product_meta">
                            <span className="posted_in">
                              Category:{' '}
                              <a href="/product-category/gamacma" rel="tag">GAMA 汽車/機車百貨</a>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Description Tabs */}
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
