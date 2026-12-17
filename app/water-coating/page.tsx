'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

type ContentTab = 'intro' | 'hard' | 'compare';

const TABS: { key: ContentTab; label: string }[] = [
  { key: 'intro',   label: '水鍍膜介紹' },
  { key: 'hard',    label: '硬鍍膜種類比較' },
  { key: 'compare', label: '水鍍膜優缺點比較' },
];

export default function WaterCoatingPage() {
  const [contentTab, setContentTab] = useState<ContentTab>('intro');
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

                    <div id="product-3063" className="product">
                      <div className="product-detail-wrapper">

                        {/* ── Gallery ── */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <span className="onsale">Sale!</span>
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image
                                src="/assets/images/water-coating-main.jpg"
                                alt="紫爆 GAMA 翠光車漆保護水鍍膜(3瓶免運費)"
                                width={600}
                                height={350}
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
                              <span><a href="/product-category/gamacma">GAMA 汽車/機車百貨</a></span>{' > '}
                              <span className="current-item">紫爆 GAMA 翠光車漆保護水鍍膜(3瓶免運費)</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">
                            紫爆 GAMA 翠光車漆保護水鍍膜<br />(3瓶免運費)
                          </h1>

                          <p className="price">
                            <del aria-hidden="true">
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>399</bdi>
                              </span>
                            </del>
                            {' '}
                            <ins>
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>350</bdi>
                              </span>
                            </ins>
                          </p>

                          <form className="cart" onSubmit={handleSubmit}>
                            <div className="quantity">
                              <label className="screen-reader-text" htmlFor="quantity">quantity</label>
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
                              <a href="/product-category/gamacma" rel="tag">GAMA 汽車/機車百貨</a>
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
                              <div className="elementor elementor-3063">
                                <section className="elementor-section elementor-top-section">
                                  <div className="elementor-container elementor-column-gap-default">
                                    <div className="elementor-widget-wrap">
                                      <div className="elementor-tabs">

                                        {/* Inner tab titles */}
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

                                          {/* Tab 1: 水鍍膜介紹 */}
                                          {contentTab === 'intro' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <Image src="/assets/images/water-coating-intro1.jpg" alt="水鍍膜介紹" width={1071} height={1500} style={{ width: '100%', height: 'auto', marginBottom: '16px' }} />

                                              <p><strong>水鍍膜</strong></p>
                                              <p><strong>* 氟素樹脂 (PTFE)</strong><br />
                                              <strong>又俗稱為鐵福龍 (Teflon) ，也就是常用於不沾鍋內面的材質。</strong><br />
                                              <strong>可以在汽車外殼形成約0.2微米的保護層，產生光澤感，也避免烤漆被刮傷或產生細小刮痕。</strong><br />
                                              <strong>鐵氟龍本身不容易跟車漆咬合，鍍膜比較容易脫落，若鍍膜劑僅含此單一成分（如：氟素水）效果僅能維持數個月到半年左右。</strong><br />
                                              <strong>為了讓產品持久度更好，目前許多市售產品都會加入矽化物或黏著劑等成分。例如這款免洗車噴蠟，就同時含有車蠟、矽、氟素等成分，使用上非常方便，效果也比一般純氟素鍍膜持久。</strong></p>

                                              <p><strong>* 矽氧化合物</strong><br />
                                              <strong>也就是玻璃的主要成分，分子細小，可以和車漆直接產生鍵結，在汽車表面形成排水層，避免灰塵、柏油等髒污附著。</strong><br />
                                              <strong>但二氧化矽硬度較高，不好推勻。為了讓車主更好上手，水鍍膜當中的二氧化矽濃度一般較低，好處是DIY鍍膜成功率高，但因為形成的鍍膜也比較薄，持久性較硬鍍膜差。</strong></p>

                                              <Image src="/assets/images/water-coating-intro2.jpg" alt="水鍍膜效果" width={2048} height={1365} style={{ width: '100%', height: 'auto', margin: '16px 0' }} />

                                              <p><strong>＃非常適合做快速烤漆保養的鍍膜產品,可溫和清潔微臟汙的烤漆,並有卓越的防水功能。</strong><br />
                                              <strong>＃可作為鍍膜後最佳保養維護劑。</strong><br />
                                              <strong>＃超撥水鍍膜可提升烤漆的亮麗感,賦柔順的觸感且閃爍著透亮的光彩。</strong><br />
                                              <strong>＃可加強之前已上蠟的效果,且可再提升本身的撥水功能。</strong><br />
                                              <strong>＃高分子無色透明材料,可用汽,機車烤漆與塑膠,大燈,安全帽鏡片等多種材質。</strong><br />
                                              <strong>＃優異的堆疊效果,可提供完美撥水效果,後續可再疊上光滑保護膜增加滑順手感。</strong><br />
                                              <strong>＃車體外部皆可使用,不分車色、消光漆、鍍路、塑料玻等多種材質。</strong><br />
                                              <strong>＃高分子無色透明材料,可長效密封的烤漆,恢復潑水效果。</strong><br />
                                              <strong>＃可堆疊並加強鍍膜或打蠟後的烤漆,提供優異的潑水與光澤表現。</strong><br />
                                              <strong>＃最簡單快速的操作方法,不用到任一塊布,只要透過高壓水槍,即可完成全車鍍膜維護。</strong></p>

                                              <p><strong>Water coating film</strong></p>
                                              <p><strong>*Fluororesin (PTFE)</strong><br />
                                              Also known as Teflon, commonly used as a material for non-stick pans. It can form a protective layer of about 0.2 microns on the surface of a car&apos;s exterior, creating a glossy finish while preventing the paint from being scratched or producing fine scratches.</p>
                                              <p><strong>*Silicon oxide compound</strong><br />
                                              Also the main component of glass, the molecules are small and can bond directly with the car paint, forming a drainage layer on the surface of the car to prevent dirt such as dust and tar from adhering.</p>
                                              <p><strong># A coating product that is very suitable for quick paint maintenance and can gently clean the slightly dirty paint while having excellent waterproof function.</strong><br />
                                              <strong># Can be used as the best maintenance agent after coating.</strong><br />
                                              <strong># Super hydrophobic coating film can enhance the brightness of the paint, give it a soft and smooth feel.</strong><br />
                                              <strong># The simplest and fastest operation method, without using any cloth, just use a high-pressure water gun to complete the full car coating maintenance.</strong></p>
                                            </div>
                                          )}

                                          {/* Tab 2: 硬鍍膜種類比較 */}
                                          {contentTab === 'hard' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <p><strong>廣義來說可將鍍膜分為兩大種類：</strong></p>
                                              <p><strong>【硬鍍膜】與【水鍍膜】，而狹義上硬鍍膜又能再細分為「樹脂類鍍膜」、「氟素類鍍膜」、「類玻璃纖維素鍍膜」、「石英鍍膜」等四種。</strong></p>
                                              <p><strong>各式硬鍍膜比較</strong></p>
                                              <ul>
                                                <li><strong>樹脂類鍍膜</strong><br />鍍膜成膜性、附著力佳，雖然鍍膜價格為四類鍍膜裡最為便宜，但因抗腐蝕、耐候性、耐磨性及光澤感較不佳，逐漸被市場淘汰。</li>
                                                <li><strong>氟素類鍍膜</strong><br />主要成分為聚四氟乙烯，成膜性、抗腐蝕性、耐候性及耐磨性都不錯，但因為附著力較差，在漆面表現的時效性沒有那麼長。</li>
                                                <li><strong>類玻璃纖維素鍍膜</strong><br />主要成分為聚矽氧烷，成膜性、附著力、抗腐蝕性、耐候性、耐磨性等效果都良好，但因為施工複雜，價格也比較昂貴。</li>
                                                <li><strong>石英鍍膜</strong><br />主要成分為二氧化矽，鍍膜後成膜性較差，需要透過加熱讓膜層硬化，硬化過程中不能接觸到水，否則膜層會流失掉，抗腐蝕性也較不佳，但耐候性、耐磨性良好。</li>
                                              </ul>
                                              <p><strong>硬鍍膜施作步驟</strong></p>
                                              <ol>
                                                <li>全車外觀詳細清潔</li>
                                                <li>將車身塑件、配件，各自使用美容紙膠帶保護</li>
                                                <li>拋光整平漆面瑕疵</li>
                                                <li>全車外觀再次清潔</li>
                                                <li>全車使用脫酯劑，並擦拭乾淨</li>
                                                <li>開始鍍膜</li>
                                                <li>紅外線烘烤</li>
                                                <li>完成鍍膜</li>
                                              </ol>
                                              <Image src="/assets/images/water-coating-hard.png" alt="硬鍍膜種類比較" width={1384} height={926} style={{ width: '100%', height: 'auto', marginTop: '16px' }} />
                                            </div>
                                          )}

                                          {/* Tab 3: 水鍍膜優缺點比較 */}
                                          {contentTab === 'compare' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <p><strong>水鍍膜優缺點比較</strong></p>
                                              <p>再來就是詢問度極高的水鍍膜產品，隨著近年來自助洗車風氣的盛行，任何汽美產品都靠自己DIY，小編也常收到車友詢問「水鍍膜產品這麼多，我該怎麼選擇呢？」等問題。</p>
                                              <p>雖然水鍍膜有鏡面光澤鍍膜、氟素美膜、氟素鍍膜劑等種類，但共同點都是高撥水性、提升光澤、抗污防塵的效果，所強調的好處是「快速、便宜、好施做」，不過水鍍膜也是有相對的限制，可以透過下列的水鍍膜優缺點比較快速了解。</p>
                                              <Image src="/assets/images/water-coating-compare.jpg" alt="水鍍膜優缺點" width={800} height={1067} style={{ width: '100%', maxWidth: '500px', height: 'auto', margin: '16px auto', display: 'block' }} />

                                              <table className="tesla-info-table">
                                                <tbody>
                                                  <tr>
                                                    <td colSpan={2}><strong>水鍍膜特性</strong></td>
                                                  </tr>
                                                  <tr>
                                                    <td><strong>優點</strong></td>
                                                    <td>費用便宜可增加烤漆光澤、具有良好撥水效果、使用方便快速、使用後不惹塵、水不易附著</td>
                                                  </tr>
                                                  <tr>
                                                    <td><strong>缺點</strong></td>
                                                    <td>時效性短、不具硬度特性、不具耐磨特性</td>
                                                  </tr>
                                                </tbody>
                                              </table>

                                              <p><strong>水鍍膜施作步驟</strong></p>
                                              <ol>
                                                <li>全車外觀詳細清潔</li>
                                                <li>將車身擦乾</li>
                                                <li>均勻在鈑金件、塑件、鍍鉻等處噴上水鍍膜</li>
                                                <li>使用超細纖維布均勻擦拭</li>
                                                <li>再使用超細纖維毛巾將車身拋亮</li>
                                                <li>完成水鍍膜</li>
                                              </ol>
                                              <p>有些水鍍膜也能在漆面是濕的狀態使用，不過在乾燥漆面使用的效果會比較好喔！看完了上述的內容，大家對於鍍膜是否有更進一步的認識了呢？或是到YouTube搜尋【GAMA水鍍膜】，都能找到我們拍攝的產品操作影片喔！</p>
                                            </div>
                                          )}

                                        </div>
                                      </div>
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
