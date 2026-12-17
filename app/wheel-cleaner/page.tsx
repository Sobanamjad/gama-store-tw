'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function WheelCleanerPage() {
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
                    <div id="product-241" className="product">
                      <div className="product-detail-wrapper">

                        {/* Gallery */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <span className="onsale">Sale!</span>
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image src="/assets/images/wheel-cleaner-main.jpg" alt="紫爆 GAMA 鋼圈專用鐵粉清潔劑" width={600} height={350} className="wp-post-image" priority />
                            </div>
                          </figure>
                        </div>

                        {/* Summary */}
                        <div className="summary entry-summary">
                          <div className="breadcrumb-wrap">
                            <div className="breadcrumbs">
                              <span><Link href="/">GAMA線上商城</Link></span>{' > '}
                              <span><a href="/shop">Products</a></span>{' > '}
                              <span className="current-item">紫爆 GAMA 鋼圈專用鐵粉清潔劑(3瓶免運費)</span>
                            </div>
                          </div>
                          <h1 className="product_title entry-title">紫爆 GAMA 鋼圈專用鐵粉清潔劑<br />(3瓶免運費)</h1>
                          <p className="price">
                            <del aria-hidden="true"><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol">NT$</span>399</bdi></span></del>{' '}
                            <ins><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol">NT$</span>350</bdi></span></ins>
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
                              <p><span style={{color:'#0000ff'}}><strong>紫爆 GAMA 鋼圈專用鐵粉清除劑產品特點</strong></span></p>
                              <p>強效去除鋼圈鐵粉及煞車鐵粉，反應迅速且不傷輪圈，紫爆效應產生後，即可用強力水柱清洗，對頑固鐵粉、剎車粉塵、輪圈髒汙等都可快速溶解、一沖即淨!</p>
                              <p>※瞬間產生紫爆效應，強力分解鐵粉髒污<br />
                              ※搭配高壓水柱清潔，頑固髒污全部Out<br />
                              ※即噴速效清潔力強，可搭配洗車泡沫使用<br />
                              ※鋼圈部位皆可使用，愛車去污安全又放心</p>
                              <Image src="/assets/images/wheel-cleaner-desc.jpg" alt="鐵粉清除劑" width={1536} height={800} style={{width:'100%',height:'auto',margin:'16px 0'}} />
                              <p><span style={{color:'#0000ff'}}><strong>GAMA鐵粉清除劑使用方法</strong></span></p>
                              <p>鋼圈乾燥時可直接噴灑，靜置1-3分鐘產生紫色變化後，立即用高壓水柱沖洗乾淨並搭配洗車泡沫清洗，可徹底清潔輪圈表面，讓鋼圈碟盤光亮如新。<br />
                              ※本藥劑不能在鑄鐵鋼圈或鑄鐵零件上停留太久至乾枯，避免反應過度侵蝕鑄鐵表面。</p>
                              <p><span style={{color:'#0000ff'}}><strong>鋼圈專用</strong></span></p>
                              <p>適用範圍：輪圈、碟盤<br />
                              主要成分：精鍊水、鐵銹氧化劑、變色指示劑、介面活性劑<br />
                              容量：750ml<br />
                              製造日期：詳如罐底<br />
                              產地：臺灣TAIWAN</p>
                              <p><span style={{color:'#0000ff'}}><strong>注意事項：</strong></span><br />
                              ※請勿放置於兒童易拿取處，嚴禁食用！<br />
                              ※切勿直接對人及動物嬉戲噴灑。<br />
                              ※使用時請配戴口罩，氣味會導致呼吸系統的不適。<br />
                              ※使用時請配戴手套，直接接觸皮膚可能會產生灼傷過敏等現象。<br />
                              ※若不慎接觸時，請用大量清水沖洗，如果無改善請即刻就醫。<br />
                              ※請先小區域測試使用，確認無不良反應後再做大面積施工。</p>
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
