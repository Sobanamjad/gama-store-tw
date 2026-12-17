'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function GlassCoatingPage() {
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
                    <div id="product-2855" className="product">
                      <div className="product-detail-wrapper">

                        {/* Gallery */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image src="/assets/images/reservation-k5.webp" alt="GAMA 頂級玻璃鍍膜" width={600} height={312} className="wp-post-image" priority />
                            </div>
                          </figure>
                        </div>

                        {/* Summary */}
                        <div className="summary entry-summary">
                          <div className="breadcrumb-wrap">
                            <div className="breadcrumbs">
                              <span><Link href="/">GAMA線上商城</Link></span>{' > '}
                              <span><a href="/shop">Products</a></span>{' > '}
                              <span><a href="/product-category/gamacma">GAMA 汽車/機車百貨</a></span>{' > '}
                              <span className="current-item">GAMA 頂級玻璃鍍膜</span>
                            </div>
                          </div>
                          <h1 className="product_title entry-title">GAMA 頂級玻璃鍍膜</h1>
                          <p className="price">
                            <span className="woocommerce-Price-amount amount">
                              <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>750</bdi>
                            </span>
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
                              <h3><strong>GAMA 頂級玻璃鍍膜</strong></h3>
                              <p>GAMA 頂級玻璃鍍膜專為汽車玻璃設計，提供超撥水效果，讓雨水迅速滑離玻璃表面，提升行車視野清晰度與安全性。</p>
                              <p><strong>產品特色：</strong><br />
                              ※超強撥水效果，雨天行車更安全<br />
                              ※有效防止水垢、油膜、污垢附著<br />
                              ※提升夜間行車能見度<br />
                              ※操作簡便，DIY輕鬆完成<br />
                              ※適用於各類車型玻璃</p>
                              <p><strong>使用方法：</strong><br />
                              1. 先清潔玻璃表面，確保乾燥無塵<br />
                              2. 均勻噴灑或塗抹於玻璃上<br />
                              3. 靜置片刻後用乾淨布巾擦拭均勻<br />
                              4. 完成後即可感受超強撥水效果</p>
                              <p><strong>注意事項：</strong><br />
                              ※請勿放置於兒童易拿取處<br />
                              ※避免接觸眼睛，若不慎接觸請立即用清水沖洗<br />
                              ※存放於陰涼乾燥處</p>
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
