'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

type ContentTab = 'product' | 'benefits' | 'types';

const TABS: { key: ContentTab; label: string }[] = [
  { key: 'product',  label: 'GAMA 汽車包膜產品' },
  { key: 'benefits', label: '車體包膜好處' },
  { key: 'types',    label: '車體包膜種類' },
];

export default function PPFS10Page() {
  const [contentTab, setContentTab] = useState<ContentTab>('product');
  const [quantity, setQuantity] = useState(1);
  const [carType, setCarType] = useState('MODEL 3');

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

                    <div id="product-2610" className="product">
                      <div className="product-detail-wrapper">

                        {/* ── Gallery ── */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <Image
                                src="/assets/images/ppf-main.png"
                                alt='GAMA PPF S10 "犀牛皮" 車體包膜(預約施工)'
                                width={600}
                                height={592}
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
                              <span><a href="/product-category/gamappf">GAMA 車漆保護膜</a></span>{' > '}
                              <span className="current-item">GAMA PPF S10 &ldquo;犀牛皮&rdquo; 車體包膜(預約施工)</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">
                            GAMA PPF S10 &ldquo;犀牛皮&rdquo; 車體包膜(預約施工)
                          </h1>
                          <p className="price">
                            <span className="woocommerce-Price-amount amount">
                              <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>10,000</bdi>
                            </span>
                          </p>

                          {/* ── Order form ── */}
                          <form className="cart" onSubmit={handleSubmit}>
                            <table className="thwepo-extra-options thwepo_simple" cellSpacing={0}>
                              <tbody>
                                <tr>
                                  <td colSpan={2} className="section-title"><h3>PPFS10</h3></td>
                                </tr>
                                <tr>
                                  <td className="label leftside">
                                    <label className="label-tag">車款</label>{' '}
                                    <abbr className="required" title="Required">*</abbr>
                                  </td>
                                  <td className="value leftside">
                                    <select
                                      id="car"
                                      name="car"
                                      value={carType}
                                      onChange={(e) => setCarType(e.target.value)}
                                      className="thwepof-input-field validate-required"
                                    >
                                      {['MODEL 3','MODEL Y','MODEL S','MODEL X','其它車款'].map((v) => (
                                        <option key={v} value={v}>{v}</option>
                                      ))}
                                    </select>
                                  </td>
                                </tr>
                              </tbody>
                            </table>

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
                              <a href="/product-category/gamappf" rel="tag">GAMA 車漆保護膜</a>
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
                              <div className="elementor elementor-2610">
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

                                          {/* Tab 1: GAMA 汽車包膜產品 */}
                                          {contentTab === 'product' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <h3><strong>GAMA PPF S10 車體包膜</strong></h3>
                                              <p>頂級GAMA 車體保護膜PPF 是一種特殊配方的漆面保護膜，臺灣PPF包膜一般俗稱犀牛皮。GAMA車體保護膜是用高性能壓敏膠、超透明 TPU 膜和獨特的自修復塗層組成，可有效增加愛車車漆亮度及保護汽車漆面的完整性，避免愛車汽車漆面受石屑或其他它外力磨損所造成的有害影響。頂級PPF翠光車漆保護膜- PREMIUM PAINT PROTECTION FILM跟一般的鍍膜有所不同，PPF (Paint Protection Film) 有一層透明的實物保護膜，厚度更是傳統鍍膜的50-70 倍，能有效地保護愛車車漆，並防止如高速公路的碎石撞擊的物理傷害，是愛車人士必選的車體保護膜。</p>
                                              <Image src="/assets/images/ppf-product1.jpg" alt="PPF產品" width={1592} height={862} style={{ width: '100%', height: 'auto', margin: '16px 0' }} />

                                              <h3><strong>產品特色:</strong></h3>
                                              <p>產品均採用聚及酯型TPU粒子，具有更優異光學性能、抗黃、拉伸等性能。</p>
                                              <p>1. 不發黃的TPU基材，每一米膜，皆是聚及脂型的TPU材料，長效防止黃變產生，保證您的貼膜體驗。<br />
                                              2. 劃痕自動修復它具有直觀的自動修復表現，洗車的劃痕、太陽炫紋等細微劃痕都可以遇熱自動修復，回彈如初。<br />
                                              3. 抗汙抗腐蝕先進的技術塗層，能夠抵禦各種酸雨、蟲屍、樹膠等污染，持久保護原廠漆面<br />
                                              4. 提高車漆亮度我們的亮光漆面膜，通過專業儀器的檢測，膜表面光澤度高達94，讓您找回新車的感覺。</p>

                                              <h3><strong>產品結構：</strong></h3>
                                              <Image src="/assets/images/ppf-structure.jpg" alt="PPF產品結構" width={1726} height={836} style={{ width: '100%', height: 'auto', margin: '16px 0' }} />

                                              <h3><strong>GAMA 車體包膜主要特徵：</strong></h3>
                                              <ol>
                                                <li><strong>出色的光學清晰度</strong></li>
                                                <li><strong>優異的抗污性</strong></li>
                                                <li><strong>自然復原特性</strong></li>
                                                <li><strong>超高疏水特性</strong></li>
                                                <li><strong>超高效抗黃變</strong></li>
                                                <li><strong>優異的耐化學性</strong></li>
                                                <li><strong>易於安裝在曲面上</strong></li>
                                              </ol>
                                              <Image src="/assets/images/ppf-features.jpg" alt="PPF特徵" width={1266} height={1246} style={{ width: '100%', height: 'auto', margin: '16px 0' }} />
                                              <Image src="/assets/images/ppf-promo.jpg" alt="PPF宣傳" width={1225} height={595} style={{ width: '100%', height: 'auto', margin: '16px 0' }} />
                                              <Image src="/assets/images/ppf-banner.jpg" alt="PPF橫幅" width={1536} height={619} style={{ width: '100%', height: 'auto', margin: '16px 0' }} />
                                            </div>
                                          )}

                                          {/* Tab 2: 車體包膜好處 */}
                                          {contentTab === 'benefits' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <p><strong>1. 保護烤漆免於酸雨的侵蝕:</strong></p>
                                              <p><strong>工業化的世界酸雨對板金的傷害是極大的，透過包膜可以保護烤漆免於酸雨的侵蝕，延長鈑金壽命。</strong></p>
                                              <Image src="/assets/images/ppf-benefit1.jpg" alt="酸雨防護" width={970} height={503} style={{ width: '100%', height: 'auto', margin: '12px 0' }} />

                                              <p><strong>2. 保養方便免打臘：</strong></p>
                                              <p><strong>汽車打蠟會漸漸磨蝕烤漆，長期累積下來也是一筆可觀的費用，只要洗車不用打蠟方便省錢又省時。</strong></p>
                                              <Image src="/assets/images/ppf-benefit2.jpg" alt="免打臘" width={970} height={503} style={{ width: '100%', height: 'auto', margin: '12px 0' }} />

                                              <p><strong>3. 防沙、跳石、柏油、樹液、蟲屍、鳥屎、酸雨、工業落塵的傷害：</strong></p>
                                              <p><strong>包膜有效隔絕外界物質對車體鈑金直接的傷害。</strong></p>
                                              <Image src="/assets/images/ppf-benefit3.jpg" alt="防跳石" width={970} height={503} style={{ width: '100%', height: 'auto', margin: '12px 0' }} />

                                              <p><strong>4. 重要部位的保護：</strong></p>
                                              <p><strong>引擎蓋、後照鏡、迎賓踏板、後行李箱等…是最常刮傷的地方，透過包膜可有效保護車體。</strong></p>
                                              <Image src="/assets/images/ppf-benefit4.jpg" alt="重要部位保護" width={970} height={503} style={{ width: '100%', height: 'auto', margin: '12px 0' }} />

                                              <p><strong>5. 變色快速不傷烤漆：</strong></p>
                                              <p><strong>看膩了愛車隨時可換新顏色，施工及移除方便，特殊的膠膜設計不傷烤漆，監理單位行照改色只要400元。</strong></p>
                                              <Image src="/assets/images/ppf-benefit5.jpg" alt="變色包膜" width={970} height={503} style={{ width: '100%', height: 'auto', margin: '12px 0' }} />

                                              <p><strong>6. 保持汽車的價值：</strong></p>
                                              <p><strong>開了五年的車，移除包膜鈑金如新，降低車輛折舊。</strong></p>
                                              <Image src="/assets/images/ppf-benefit6.jpg" alt="保持車值" width={970} height={503} style={{ width: '100%', height: 'auto', margin: '12px 0' }} />

                                              <p><strong>7. 計程車變色經濟選擇：</strong></p>
                                              <p><strong>現在的計程車都是採用烤漆，要賣掉時需要再花一次錢烤漆改色，但烤漆過的鈑金效果不佳失去價值，並且花兩次的鈑金費用。採用車體包膜改色，花一次錢又可保護鈑金，賣車時只要移除膠膜即可，是更有效率且經濟的選擇。</strong></p>
                                              <Image src="/assets/images/ppf-benefit7.jpg" alt="計程車包膜" width={970} height={503} style={{ width: '100%', height: 'auto', margin: '12px 0' }} />
                                            </div>
                                          )}

                                          {/* Tab 3: 車體包膜種類 */}
                                          {contentTab === 'types' && (
                                            <div className="elementor-tab-content elementor-clearfix elementor-active" role="tabpanel">
                                              <p><strong>車體包膜資材的成分種類</strong></p>
                                              <Image src="/assets/images/ppf-types.jpg" alt="包膜種類" width={1024} height={184} style={{ width: '100%', height: 'auto', margin: '12px 0' }} />

                                              <p><strong>1. 鑄造式膠膜:</strong><br />
                                              一般為7-11、麥當勞招牌所使用之耐候型膠膜，製程、成本皆比傳統卡典西德高出6至10倍，其穩定性、耐熱、耐冷、耐腐蝕、抗UV、延展服貼性佳、分子結構非常穩定，為膠膜之首選，屬於高價位之車體包膜資材。</p>

                                              <p><strong>2. 延壓式膠膜:</strong><br />
                                              採用高分子抗UV之聚氯乙烯PVC，穩定性、耐熱、耐冷、耐腐蝕、抗UV、延展服貼性之表現比卡典西德更為出色，屬於中高價位之車體包膜資材。</p>

                                              <p><strong>3. 卡典西德:</strong><br />
                                              即所謂廣告用的便宜PVC膠膜，沒有做抗UV處理、分子結構鬆散不穩定、不耐候、易褪色、易黃變、時間久了膜會有脆化龜裂現象難以移除，許多大陸品牌為降低成本皆採用，再取英文品牌魚目混珠。</p>

                                              <p><strong>4. PPF自體修復膜:</strong><br />
                                              聚胺酯（Polyurethane，IUPAC縮寫為PU）主鏈中含有胺基甲酸酯特徵單元的一類高分子。具彈性延展佳而廣泛用於：塗層、黏合劑、低速輪胎、墊圈、車貼材料等工業領域。聚胺酯還被用於製造保險套和醫療器材和材料，因良好延展抗穿透性，對於高速行駛的跳石問題有絕佳防護效果。</p>
                                              <Image src="/assets/images/ppf-types2.jpg" alt="PPF自體修復膜" width={970} height={503} style={{ width: '100%', height: 'auto', margin: '12px 0' }} />

                                              <p><strong>包膜後保養</strong><br />
                                              完成汽車包膜後，只要注意幾個日常保養事項，即可讓車膜長期維持亮麗外觀：<br />
                                              <strong>維持車身整潔</strong> – 一旦車身沾上油汙，建議立刻擦拭，以免油汙停留過久導致乙烯基的膠膜變質。<br />
                                              <strong>為您的愛車提供良好環境</strong> – 建議將車輛停放於室內或裝有遮陽罩的區域，良好的環境能夠保護膠膜免於陽光與紫外線曝曬。<br />
                                              <strong>污漬處理</strong> – 將髒污浸泡熱肥皂水數分鐘即可軟化，然後徹底清洗再乾燥。不可使用刷子或研磨工具，避免刮傷膠膜。<br />
                                              <strong>最好手洗</strong> – 盡可能手洗您的愛車，如果必須送進自動洗車場，請選擇非接觸式洗車機。</p>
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
