'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function ReservationPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'info'>('details');
  const [activeContentTab, setActiveContentTab] = useState<'reservation' | 'gifts'>('reservation');

  const images = [
    '/assets/images/reservation-S__26329107-600x319.jpg',
    '/assets/images/reservation-S__34578500.webp',
    '/assets/images/reservation-S__34578496.webp',
    '/assets/images/reservation-S__34578497.webp',
    '/assets/images/reservation-S__34578498.webp',
    '/assets/images/reservation-S__34578499.webp',
    '/assets/images/reservation-k5.webp',
    '/assets/images/reservation-gift-usb.jpg',
  ];

  const [formData, setFormData] = useState({
    car: '小型車',
    front: '前檔冰盾S6',
    roof: 'TPU S7',
    gift: 'GAMA玻璃鍍膜',
    location: '臺北-南港菲力克斯隔熱紙',
    series: 'TX氮化金屬',
  });

  const handleSelectChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Added to cart!'); // Replace with actual cart logic
  };

  return (
    <>
      <StandardHeader />
      <div id="page" className="site product-page-content">
        <a className="skip-link screen-reader-text" href="#content">
          Skip to content
        </a>

        <div id="content" className="site-content">
          <div className="container">
            <section className="wrap-detail-page">
              <div className="row">
                <div id="primary" className="content-area col-12">
                  <main id="main" className="site-main post-detail-content woocommerce-products">
                    <div className="woocommerce-notices-wrapper"></div>

                    <div id="product-1108" className="product">
                      {/* Product Detail Wrapper */}
                      <div className="product-detail-wrapper">
                        {/* Product Images */}
                        <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images images">
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image">
                              <a href={images[selectedImage]}>
                                <Image
                                  src={images[selectedImage]}
                                  alt="GAMA線上預約送好禮"
                                  width={600}
                                  height={360}
                                  className="wp-post-image"
                                  priority
                                />
                              </a>
                            </div>
                          </figure>
                          <ol className="flex-control-nav flex-control-thumbs">
                            {images.map((img, idx) => (
                              <li key={idx} onClick={() => setSelectedImage(idx)}>
                                <Image
                                  src={img}
                                  alt=""
                                  width={100}
                                  height={100}
                                  className={selectedImage === idx ? 'flex-active' : ''}
                                />
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* Product Summary */}
                        <div className="summary entry-summary">
                          <div className="breadcrumb-wrap">
                            <div className="breadcrumbs">
                              <span>
                                <Link href="/">GAMA線上商城</Link>
                              </span>
                              {' > '}
                              <span>
                                <a href="/shop">Products</a>
                              </span>
                              {' > '}
                              <span>
                                <a href="/product-category/gamawft">GAMA 汽車隔熱紙</a>
                              </span>
                              {' > '}
                              <span className="current-item">GAMA線上預約送好禮</span>
                            </div>
                          </div>

                          <h1 className="product_title entry-title">GAMA線上預約送好禮</h1>
                          <p className="price">
                            <span className="woocommerce-Price-amount amount">
                              <bdi>
                                <span className="woocommerce-Price-currencySymbol">NT$</span>3,000
                              </bdi>
                            </span>
                          </p>

                          {/* Add to Cart Form */}
                          <form className="cart" onSubmit={handleAddToCart}>
                            <table className="thwepo-extra-options thwepo_simple" cellSpacing="0">
                              <tbody>
                                <tr>
                                  <td className="label leftside">
                                    <label className="label-tag">車款</label>{' '}
                                    <abbr className="required" title="Required">
                                      *
                                    </abbr>
                                  </td>
                                  <td className="value leftside">
                                    <select
                                      id="car"
                                      name="car"
                                      value={formData.car}
                                      onChange={(e) => handleSelectChange('car', e.target.value)}
                                      className="thwepof-input-field validate-required"
                                    >
                                      <option value="小型車">小型車</option>
                                      <option value="中型車(房車)">中型車(房車)</option>
                                      <option value="中大型車(休旅車)">中大型車(休旅車)</option>
                                      <option value="大型車(商務車)">大型車(商務車)</option>
                                      <option value="大型車(貨車)">大型車(貨車)</option>
                                      <option value="其他車款">其他車款</option>
                                    </select>
                                  </td>
                                </tr>
                                <tr>
                                  <td className="label leftside">
                                    <label className="label-tag">前檔冰盾外貼膜</label>{' '}
                                    <abbr className="required" title="Required">
                                      *
                                    </abbr>
                                  </td>
                                  <td className="value leftside">
                                    <select
                                      id="front"
                                      name="front"
                                      value={formData.front}
                                      onChange={(e) => handleSelectChange('front', e.target.value)}
                                      className="thwepof-input-field validate-required"
                                    >
                                      <option value="前檔冰盾S6">前檔冰盾S6</option>
                                      <option value="前檔冰盾S6T">前檔冰盾S6T</option>
                                      <option value="無">無</option>
                                    </select>
                                  </td>
                                </tr>
                                <tr>
                                  <td className="label leftside">
                                    <label className="label-tag">天窗冰盾外貼</label>{' '}
                                    <abbr className="required" title="Required">
                                      *
                                    </abbr>
                                  </td>
                                  <td className="value leftside">
                                    <select
                                      id="roof"
                                      name="roof"
                                      value={formData.roof}
                                      onChange={(e) => handleSelectChange('roof', e.target.value)}
                                      className="thwepof-input-field validate-required"
                                    >
                                      <option value="TPU S7">TPU S7</option>
                                      <option value="無">無</option>
                                    </select>
                                  </td>
                                </tr>
                                <tr>
                                  <td className="label leftside">
                                    <label className="label-tag">贈品選擇</label>{' '}
                                    <abbr className="required" title="Required">
                                      *
                                    </abbr>
                                  </td>
                                  <td className="value leftside">
                                    <select
                                      id="gift"
                                      name="gift"
                                      value={formData.gift}
                                      onChange={(e) => handleSelectChange('gift', e.target.value)}
                                      className="thwepof-input-field validate-required"
                                    >
                                      <option value="GAMA玻璃鍍膜">GAMA玻璃鍍膜</option>
                                      <option value="GAMA汽車點菸USB充電器">
                                        GAMA汽車點菸USB充電器
                                      </option>
                                    </select>
                                  </td>
                                </tr>
                                <tr>
                                  <td className="label leftside">
                                    <label className="label-tag">預約施工地點</label>{' '}
                                    <abbr className="required" title="Required">
                                      *
                                    </abbr>
                                  </td>
                                  <td className="value leftside">
                                    <select
                                      id="location"
                                      name="location"
                                      value={formData.location}
                                      onChange={(e) =>
                                        handleSelectChange('location', e.target.value)
                                      }
                                      className="thwepof-input-field validate-required"
                                    >
                                      <option value="臺北-南港菲力克斯隔熱紙">
                                        臺北-南港菲力克斯隔熱紙
                                      </option>
                                      <option value="臺北-北投玖昇隔熱紙">
                                        臺北-北投玖昇隔熱紙
                                      </option>
                                      <option value="臺北-濱江街誠隆隔熱紙">
                                        臺北-濱江街誠隆隔熱紙
                                      </option>
                                      <option value="新北-中和藍天隔熱紙">
                                        新北-中和藍天隔熱紙
                                      </option>
                                      <option value="新北-新莊汎翔隔熱紙">
                                        新北-新莊汎翔隔熱紙
                                      </option>
                                      <option value="新竹-弘群隔熱紙">新竹-弘群隔熱紙</option>
                                      <option value="新竹-竹北昱強汽車大樓隔熱紙">
                                        新竹-竹北昱強汽車大樓隔熱紙
                                      </option>
                                      <option value="桃園-群展汽車大樓隔熱紙平鎮店">
                                        桃園-群展汽車大樓隔熱紙平鎮店
                                      </option>
                                      <option value="桃園-群展汽車大樓隔熱紙中壢店">
                                        桃園-群展汽車大樓隔熱紙中壢店
                                      </option>
                                      <option value="臺中-涼崧汽車大樓隔熱紙">
                                        臺中-涼崧汽車大樓隔熱紙
                                      </option>
                                      <option value="臺中-楓采汽車大樓隔熱紙">
                                        臺中-楓采汽車大樓隔熱紙
                                      </option>
                                      <option value="臺中-新戰汽車大樓隔熱紙">
                                        臺中-新戰汽車大樓隔熱紙
                                      </option>
                                      <option value="臺中-倍斯特隔熱紙">臺中-倍斯特隔熱紙</option>
                                      <option value="臺中-美力可汽車大樓隔熱紙">
                                        臺中-美力可汽車大樓隔熱紙
                                      </option>
                                      <option value="臺中-群逸專業隔熱紙">
                                        臺中-群逸專業隔熱紙
                                      </option>
                                      <option value="臺中-裕民隔熱紙">臺中-裕民隔熱紙</option>
                                      <option value="臺中-膜境隔熱紙">臺中-膜境隔熱紙</option>
                                      <option value="彰化-新戰汽車大樓隔熱紙">
                                        彰化-新戰汽車大樓隔熱紙
                                      </option>
                                      <option value="彰化-中央隔熱紙">彰化-中央隔熱紙</option>
                                      <option value="彰化-全新隔熱紙">彰化-全新隔熱紙</option>
                                      <option value="臺南-上昇隔熱紙">臺南-上昇隔熱紙</option>
                                      <option value="臺南-永仁隔熱紙東區">
                                        臺南-永仁隔熱紙東區
                                      </option>
                                      <option value="臺南-永仁隔熱紙南區">
                                        臺南-永仁隔熱紙南區
                                      </option>
                                      <option value="臺南-坤獅隔熱紙">臺南-坤獅隔熱紙</option>
                                      <option value="臺南-順興汽車大樓隔熱紙">
                                        臺南-順興汽車大樓隔熱紙
                                      </option>
                                      <option value="臺南-瑞登隔熱紙">臺南-瑞登隔熱紙</option>
                                      <option value="高雄-統盛隔熱紙">高雄-統盛隔熱紙</option>
                                      <option value="高雄-尚賓隔熱紙">高雄-尚賓隔熱紙</option>
                                      <option value="屏東-冠昇汽車隔熱紙">
                                        屏東-冠昇汽車隔熱紙
                                      </option>
                                      <option value="宜蘭-宇晟隔熱紙">宜蘭-宇晟隔熱紙</option>
                                      <option value="宜蘭-錦吉隔熱紙">宜蘭-錦吉隔熱紙</option>
                                      <option value="花蓮-錦吉隔熱紙">花蓮-錦吉隔熱紙</option>
                                    </select>
                                  </td>
                                </tr>
                                <tr>
                                  <td className="label leftside">
                                    <label className="label-tag">方案系列</label>{' '}
                                    <abbr className="required" title="Required">
                                      *
                                    </abbr>
                                  </td>
                                  <td className="value leftside">
                                    <select
                                      id="series"
                                      name="series"
                                      value={formData.series}
                                      onChange={(e) => handleSelectChange('series', e.target.value)}
                                      className="thwepof-input-field validate-required"
                                    >
                                      <option value="TX氮化金屬">TX氮化金屬</option>
                                      <option value="MX黑盾抗菌">MX黑盾抗菌</option>
                                      <option value="E系列翠光系列">E系列翠光系列</option>
                                      <option value="LA磁控極黑金屬系列">LA磁控極黑金屬系列</option>
                                      <option value="C系列">C系列</option>
                                      <option value="M系列">M系列</option>
                                      <option value="其他系列">其他系列</option>
                                    </select>
                                  </td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="quantity">
                              <label className="screen-reader-text" htmlFor="quantity">
                                GAMA線上預約送好禮 quantity
                              </label>
                              <input
                                type="number"
                                id="quantity"
                                className="input-text qty text"
                                step="1"
                                min="1"
                                max=""
                                name="quantity"
                                value={quantity}
                                onChange={(e) => setQuantity(Number(e.target.value))}
                                title="Qty"
                                size={4}
                                placeholder=""
                              />
                            </div>

                            <button
                              type="submit"
                              name="add-to-cart"
                              value="1108"
                              className="single_add_to_cart_button button alt"
                            >
                              Add to cart
                            </button>
                          </form>

                          {/* Wishlist & Compare Placeholder */}
                          <div className="product_meta">
                            <span className="posted_in">
                              Category:{' '}
                              <a href="/product-category/gamawft" rel="tag">
                                GAMA 汽車隔熱紙
                              </a>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Tabs Section */}
                      <div className="row">
                        <div className="col-12">
                          <div className="woocommerce-tabs wc-tabs-wrapper">
                            <ul className="tabs wc-tabs" role="tablist">
                              <li
                                className={`description_tab ${activeTab === 'details' ? 'active' : ''}`}
                                onClick={() => setActiveTab('details')}
                                role="tab"
                              >
                                <a href="#tab-description">Description</a>
                              </li>
                              <li
                                className={`additional_information_tab ${activeTab === 'info' ? 'active' : ''}`}
                                onClick={() => setActiveTab('info')}
                                role="tab"
                              >
                                <a href="#tab-additional_information">Additional information</a>
                              </li>
                            </ul>

                            {/* Description Tab */}
                            {activeTab === 'details' && (
                              <div
                                className="woocommerce-Tabs-panel woocommerce-Tabs-panel--description panel entry-content wc-tab"
                                role="tabpanel"
                              >
                                <h2>Description</h2>

                                <div className="elementor elementor-1108">
                                  <section className="elementor-section elementor-top-section">
                                    <div className="elementor-container elementor-column-gap-default">
                                      <div className="elementor-column elementor-col-100">
                                        <div className="elementor-widget-wrap">
                                          <div className="elementor-tabs">
                                            <div className="elementor-tabs-wrapper" role="tablist">
                                              <div
                                                className={`elementor-tab-title ${activeContentTab === 'reservation' ? 'elementor-active' : ''}`}
                                                onClick={() => setActiveContentTab('reservation')}
                                                role="tab"
                                              >
                                                GAMA線上預約
                                              </div>
                                              <div
                                                className={`elementor-tab-title ${activeContentTab === 'gifts' ? 'elementor-active' : ''}`}
                                                onClick={() => setActiveContentTab('gifts')}
                                                role="tab"
                                              >
                                                贈品圖(贈品二選一)
                                              </div>
                                            </div>

                                            <div className="elementor-tabs-content-wrapper">
                                              {activeContentTab === 'reservation' && (
                                                <div
                                                  className="elementor-tab-content elementor-clearfix elementor-active"
                                                  role="tabpanel"
                                                >
                                                  <h3>
                                                    <span style={{ color: '#000000' }}>
                                                      ✅
                                                      <strong>
                                                        <span style={{ color: '#0000ff' }}>
                                                          線上預約專案 :
                                                        </span>
                                                      </strong>
                                                    </span>
                                                  </h3>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        官網限定，即日起線上預約，線上刷卡預付3000元訂金，可享GAMA預約小禮品。
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <h3>
                                                    <span style={{ color: '#0000ff' }}>
                                                      <strong>✅活動日期 :</strong>
                                                    </span>
                                                  </h3>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        2026開始，訂購刷卡方案請與GAMA小編聯繫.
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <h3>
                                                    <span style={{ color: '#000000' }}>
                                                      ✅
                                                      <strong>
                                                        <span style={{ color: '#0000ff' }}>
                                                          線上小編 :
                                                        </span>
                                                      </strong>
                                                    </span>
                                                  </h3>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        https://lin.ee/Ym3jNGO
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <h3>
                                                    <span style={{ color: '#0000ff' }}>
                                                      <strong>✅專案內容 :</strong>
                                                    </span>
                                                  </h3>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        1.
                                                        車主指定GAMA隔熱紙方案，並完成線上刷卡預定車主.
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        A. 可享有優先排定施工時間和地點.
                                                      </span>
                                                    </strong>
                                                    <br />
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        B. 贈送GAMA小禮品
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <h3>
                                                    <span style={{ color: '#000000' }}>
                                                      ✅
                                                      <strong>
                                                        <span style={{ color: '#0000ff' }}>
                                                          注意事項 :
                                                        </span>
                                                      </strong>
                                                    </span>
                                                  </h3>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        1.
                                                        本活動由臺灣柯美GAMA免費贈送，折價優惠及活動贈品均由臺灣柯美主辦提供.
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        2.
                                                        GAMA隔熱紙線上預約專案須先完成線上刷卡預付金額，付款成功3天後，無法取消預約.(取消預約請聯絡官方客服)
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        3.
                                                        施工完成，填寫電子保卡後，會安排寄出贈品.
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        4. 本專案數量有限，贈品送完為止.
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        5.
                                                        此方案訂購價格3000元，會在施工完成後、付款時，依照客人選擇的系列方案總價中扣除.
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        6.臺灣柯美股份有限公司保留以上活動內容修改之權益，並有權決定取消、終止、修改活動細項或暫停活動…等權利。敬請見諒!
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        7.
                                                        若因遇不可抗力因素，活動將有延後舉辦或取消可能.
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        8.
                                                        此活動入有任何其他未盡事宜，悉依主辦單位相關規定.
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        9.
                                                        主辦單位保留擴大、取消或終止該活動之全部或其中任何一部份並對規則作出修改之權利.
                                                      </span>
                                                    </strong>
                                                  </p>
                                                  <p>
                                                    <strong>
                                                      <span style={{ color: '#000000' }}>
                                                        10.
                                                        活動如發生任何爭議修改，概以主辦單位之決定為準，無須事前通知.
                                                      </span>
                                                    </strong>
                                                  </p>
                                                </div>
                                              )}

                                              {activeContentTab === 'gifts' && (
                                                <div
                                                  className="elementor-tab-content elementor-clearfix"
                                                  role="tabpanel"
                                                >
                                                  <h2>
                                                    <strong>
                                                      <span style={{ color: '#0000ff' }}>
                                                        USB充電器
                                                      </span>
                                                    </strong>
                                                  </h2>
                                                  <p>
                                                    <Image
                                                      src="/assets/images/reservation-gift-usb.jpg"
                                                      alt="USB充電器"
                                                      width={600}
                                                      height={360}
                                                    />
                                                  </p>
                                                  <h2>
                                                    <span style={{ color: '#0000ff' }}>
                                                      <strong>玻璃鍍膜組</strong>
                                                    </span>
                                                  </h2>
                                                  <p>
                                                    <Image
                                                      src="/assets/images/reservation-k5.webp"
                                                      alt="玻璃鍍膜組"
                                                      width={600}
                                                      height={312}
                                                    />
                                                  </p>
                                                </div>
                                              )}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </section>
                                </div>
                              </div>
                            )}

                            {/* Additional Information Tab */}
                            {activeTab === 'info' && (
                              <div
                                className="woocommerce-Tabs-panel woocommerce-Tabs-panel--additional_information panel entry-content wc-tab"
                                role="tabpanel"
                              >
                                <h2>Additional information</h2>
                                <table className="woocommerce-product-attributes shop_attributes">
                                  <tbody>
                                    <tr>
                                      <th>車款</th>
                                      <td>
                                        <p>
                                          小型車, 中型車(房車), 中大型車(休旅車), 大型車(商務車),
                                          大型車(貨車), 其他車款
                                        </p>
                                      </td>
                                    </tr>
                                    <tr>
                                      <th>方案選擇</th>
                                      <td>
                                        <p>
                                          TX氮化金屬, MX黑盾抗菌, E系列翠光系列,
                                          LA磁控極黑金屬系列, C系列, M系列, 其他系列
                                        </p>
                                      </td>
                                    </tr>
                                    <tr>
                                      <th>前檔冰盾外貼</th>
                                      <td>
                                        <p>前檔冰盾S6, 前檔冰盾S6T, 無</p>
                                      </td>
                                    </tr>
                                    <tr>
                                      <th>天窗冰盾外貼</th>
                                      <td>
                                        <p>TPU S7, 無</p>
                                      </td>
                                    </tr>
                                    <tr>
                                      <th>贈品選擇</th>
                                      <td>
                                        <p>GAMA玻璃鍍膜, GAMA汽車點菸USB充電器</p>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            )}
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
