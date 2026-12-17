'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function T400Page() {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const images = [
    '/assets/images/tw-11134207-7r98w-lv437um7b3082c-600x600.jpg',
    '/assets/images/tw-11134207-7r98o-lv437umra9rs31-600x600.jpg',
    '/assets/images/tw-11134207-7r98v-lv437umra97t62-600x600.jpg',
  ];

  const thumbs = [
    '/assets/images/tw-11134207-7r98w-lv437um7b3082c-100x100.jpg',
    '/assets/images/tw-11134207-7r98o-lv437umra9rs31-100x100.jpg',
    '/assets/images/tw-11134207-7r98v-lv437umra97t62-100x100.jpg',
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
                    <div id="product-3540" className="product type-product status-publish instock sale">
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
                                  alt="GAMA救車電池 T400"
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
                                  alt={`T400 image ${i + 1}`}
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
                              <span className="current-item">GAMA救車電池T400 GAMA電池 GAMA緊急啟動電源</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">GAMA救車電池T400 GAMA電池 GAMA緊急啟動電源</h1>

                          <p className="price">
                            <del aria-hidden="true">
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>3,200</bdi>
                              </span>
                            </del>{' '}
                            <ins>
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>2,700</bdi>
                              </span>
                            </ins>
                          </p>

                          <form className="cart" onSubmit={handleSubmit}>
                            <div className="quantity">
                              <label className="screen-reader-text" htmlFor="quantity_t400">
                                GAMA救車電池T400 quantity
                              </label>
                              <input
                                type="number"
                                id="quantity_t400"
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
                              <p><strong>GAMA 救車電池 T400</strong></p>
                              <p>品牌: GAMA</p>
                              <p>型號: T400</p>
                              <p>標頭: 緊急啟動電源</p>
                              <p>電壓: 12V</p>
                              <p>容量: 8.5Ah</p>
                              <p>尺寸: 長17.5 X 寬13.5 X 高14.5</p>
                              <p>重量: 3.2KG</p>
                              <p>產地: 臺灣</p>
                              <p>顏色: 黑色、紅色、藍色</p>
                              <p>
                                使用方法連結:{' '}
                                <a href="https://www.youtube.com/watch?v=JAJXVC5QnE4" target="_blank" rel="noopener noreferrer">
                                  YouTube 教學影片
                                </a>
                              </p>

                              <p><strong>GAMA 產品保證</strong></p>
                              <p>- 保固範圍: 新品瑕疵</p>
                              <p>- 保固來源: 原廠保固</p>
                              <p>- 保固期限: 正常使用下保固六個月</p>
                              <p>顧客諮詢服務中心: 本公司客服中心</p>

                              <p><strong>GAMA 超強啟動力</strong></p>
                              <p>100% 啟動 12V 汽油車，堆高機，12V 發動機，大型汽車</p>

                              <p><strong>GAMA 汽車救援使用方法</strong></p>
                              <p>1. 按鈕確認電瓶電壓大於 12.6V</p>
                              <p>2. 如果電壓不夠，請先充電</p>
                              <p>3. 打開引擎蓋確認車子的正極 + 及負極 -</p>
                              <p>4. 先把紅色夾子夾上汽車電池的正極</p>
                              <p>5. 再將黑色夾子夾上汽車電池的負極</p>
                              <p>6. 回到車子發動車子</p>
                              <p>7. 引擎發動後再取下夾子</p>
                              <p>8. 先移除黑色的夾子</p>
                              <p>9. 再移除紅色的夾子</p>

                              <p><strong>GAMA 充電器使用方式</strong></p>
                              <p>1. 有使用過救車組就必須充電</p>
                              <p>
                                2. 電池特性會自行放電，平常備用時，每3個月至少補充電一次，充電時電池電壓顯示至少到
                                15V ± 0.1，當電池充飽可以多充 3-5 小時，不可忘記拔除插頭，
                                否則會損壞充電器與救車組電池
                              </p>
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
