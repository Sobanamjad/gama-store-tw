'use client';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/lib/cartContext';

const fmt = (n: number) => 'NT$' + n.toLocaleString();

export default function CartPage() {
  const { items, total, removeItem, updateQty } = useCart();

  return (
    <>
      <Header />
      <div id="page" className="site product-page-content">
        <a className="skip-link screen-reader-text" href="#content">Skip to content</a>
        <div id="content" className="site-content">
          <div className="container">
            <section className="wrap-detail-page">
              <h1 className="page-title entry-title">購物車</h1>
              <div className="breadcrumb-wrap">
                <div className="breadcrumbs">
                  <span><Link href="/">GAMA線上商城</Link></span>{' > '}
                  <span className="current-item">購物車</span>
                </div>
              </div>

              <div className="row">
                <div id="primary" className="content-area col-12">
                  <main id="main" className="site-main">
                    <div className="woocommerce">
                      <div className="woocommerce-notices-wrapper"></div>

                      {items.length === 0 ? (
                        <>
                          <p className="cart-empty woocommerce-info">Your cart is currently empty.</p>
                          <p className="return-to-shop">
                            <Link className="button wc-backward" href="/">Return to shop</Link>
                          </p>
                        </>
                      ) : (
                        <form className="woocommerce-cart-form">
                          <table className="shop_table shop_table_responsive cart woocommerce-cart-form__contents">
                            <thead>
                              <tr>
                                <th className="product-remove"></th>
                                <th className="product-thumbnail"></th>
                                <th className="product-name">商品</th>
                                <th className="product-price">單價</th>
                                <th className="product-quantity">數量</th>
                                <th className="product-subtotal">小計</th>
                              </tr>
                            </thead>
                            <tbody>
                              {items.map((item) => (
                                <tr key={item.productId} className="woocommerce-cart-form__cart-item cart_item">
                                  <td className="product-remove">
                                    <button type="button" className="remove" aria-label="Remove"
                                      onClick={() => removeItem(item.productId)}>×</button>
                                  </td>
                                  <td className="product-thumbnail">
                                    <Link href={`/products/${item.slug}`}>
                                      <Image src={item.image} alt={item.name} width={80} height={80} style={{ objectFit: 'cover' }} />
                                    </Link>
                                  </td>
                                  <td className="product-name" data-title="商品">
                                    <Link href={`/products/${item.slug}`}>{item.name}</Link>
                                  </td>
                                  <td className="product-price" data-title="單價">
                                    <span className="woocommerce-Price-amount amount">
                                      <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{item.price.toLocaleString()}</bdi>
                                    </span>
                                  </td>
                                  <td className="product-quantity" data-title="數量">
                                    <div className="quantity">
                                      <input type="number" className="input-text qty text"
                                        value={item.quantity} min="1" step="1"
                                        onChange={(e) => updateQty(item.productId, Number(e.target.value))} />
                                    </div>
                                  </td>
                                  <td className="product-subtotal" data-title="小計">
                                    <span className="woocommerce-Price-amount amount">
                                      <bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{(item.price * item.quantity).toLocaleString()}</bdi>
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>

                          {/* Cart totals */}
                          <div className="cart-collaterals">
                            <div className="cart_totals">
                              <h2>訂單總計</h2>
                              <table className="shop_table shop_table_responsive">
                                <tbody>
                                  <tr className="cart-subtotal">
                                    <th>小計</th>
                                    <td><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{total.toLocaleString()}</bdi></span></td>
                                  </tr>
                                  <tr className="order-total">
                                    <th>總計</th>
                                    <td><strong><span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol">NT$</span>{total.toLocaleString()}</bdi></span></strong></td>
                                  </tr>
                                </tbody>
                              </table>
                              <div className="wc-proceed-to-checkout">
                                <Link href="/checkout" className="checkout-button button alt wc-forward">
                                  前往結帳
                                </Link>
                              </div>
                            </div>
                          </div>
                        </form>
                      )}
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
