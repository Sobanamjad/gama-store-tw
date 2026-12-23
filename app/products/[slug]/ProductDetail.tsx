'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { useCart } from '@/lib/cartContext';

export default function ProductDetail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const hasSale = Boolean(product.salePrice && product.salePrice < product.price);
  const isVariable = product.priceMax != null;
  const allImages = product.galleryImages?.length > 0 ? product.galleryImages : [product.image];
  const displayPrice = product.salePrice ?? product.price;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      price: displayPrice,
    }, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div id="page" className="site product-page-content">
      <a className="skip-link screen-reader-text" href="#content">Skip to content</a>
      <div id="content" className="site-content">
        <div className="container">
          <section className="wrap-detail-page">
            <div className="row">
              <div id="primary" className="content-area col-12">
                <main id="main" className="site-main post-detail-content woocommerce-products">
                  <div className="woocommerce-notices-wrapper"></div>
                  <div className="product type-product status-publish instock">
                    <div className="product-detail-wrapper">

                      {/* Sale Badge */}
                      {hasSale && <span className="onsale">Sale!</span>}

                      {/* Gallery */}
                      <div className="woocommerce-product-gallery woocommerce-product-gallery--with-images woocommerce-product-gallery--columns-4 images">
                        <div className="flex-viewport">
                          <figure className="woocommerce-product-gallery__wrapper">
                            <div className="woocommerce-product-gallery__image flex-active-slide">
                              <Image
                                src={allImages[activeImage]}
                                alt={product.name}
                                width={0}
                                height={0}
                                sizes="100vw"
                                className="wp-post-image"
                                priority
                                style={{ width: 'auto', height: 'auto', maxWidth: '100%' }}
                              />
                            </div>
                          </figure>
                        </div>
                        {allImages.length > 1 && (
                          <ol className="flex-control-nav flex-control-thumbs">
                            {allImages.map((src, i) => (
                              <li key={i}>
                                <Image
                                  src={src}
                                  alt={`${product.name} ${i + 1}`}
                                  width={150}
                                  height={0}
                                  className={i === activeImage ? 'flex-active' : ''}
                                  style={{ cursor: 'pointer' }}
                                  onClick={() => setActiveImage(i)}
                                />
                              </li>
                            ))}
                          </ol>
                        )}
                      </div>

                      {/* Summary */}
                      <div className="summary entry-summary">
                        <div className="breadcrumb-wrap">
                          <div className="breadcrumbs">
                            <span><Link href="/">GAMA線上商城</Link></span>{' > '}
                            <span>Products</span>{' > '}
                            <span className="current-item">{product.name}</span>
                          </div>
                        </div>

                        <h1 className="product_title entry-title">{product.name}</h1>

                        <p className="price">
                          {isVariable ? (
                            <>
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{product.price.toLocaleString()}</bdi>
                              </span>
                              {' – '}
                              <span className="woocommerce-Price-amount amount">
                                <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{product.priceMax!.toLocaleString()}</bdi>
                              </span>
                            </>
                          ) : hasSale ? (
                            <>
                              <del aria-hidden="true">
                                <span className="woocommerce-Price-amount amount">
                                  <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{product.price.toLocaleString()}</bdi>
                                </span>
                              </del>{' '}
                              <ins>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{product.salePrice!.toLocaleString()}</bdi>
                                </span>
                              </ins>
                            </>
                          ) : (
                            <span className="woocommerce-Price-amount amount">
                              <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{product.price.toLocaleString()}</bdi>
                            </span>
                          )}
                        </p>

                        <form className="cart" onSubmit={handleSubmit}>
                          <div className="quantity">
                            <label className="screen-reader-text" htmlFor="qty_product">quantity</label>
                            <input
                              type="number"
                              id="qty_product"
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
                          <button type="submit" className="single_add_to_cart_button button alt"
                            style={{ background: added ? '#2e7d32' : undefined, transition: 'background 0.3s' }}>
                            {added ? '✓ 已加入購物車' : '加入購物車'}
                          </button>
                        </form>

                        <div className="product_meta">
                          <span className="posted_in">
                            Category: <a href="/product-category/gamacma" rel="tag">{product.category}</a>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    {product.descriptionHtml && (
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
                              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                  </div>
                </main>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
