'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState('');

  const updateQty = (id: number, qty: number) => {
    if (qty < 1) return;
    setCartItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item)));
  };

  const removeItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <StandardHeader />
      <div id="page" className="site product-page-content">
        <a className="skip-link screen-reader-text" href="#content">Skip to content</a>

        <div id="content" className="site-content">
          <div className="container">
            <section className="wrap-detail-page">

              <h1 className="page-title entry-title">購物車</h1>

              <div className="breadcrumb-wrap">
                <div className="breadcrumbs">
                  <span><Link href="/">GAMA線上商城</Link></span>
                  {' > '}
                  <span className="current-item">購物車</span>
                </div>
              </div>

              <div className="row">
                <div id="primary" className="content-area col-12">
                  <main id="main" className="site-main">
                    <article className="hentry">
                      <div className="entry-content">
                        <div className="woocommerce">
                          <div className="woocommerce-notices-wrapper"></div>

                          {cartItems.length === 0 ? (
                            /* ── Empty cart ── */
                            <>
                              <p className="cart-empty woocommerce-info">
                                Your cart is currently empty.
                              </p>
                              <p className="return-to-shop">
                                <Link className="button wc-backward" href="/">
                                  Return to shop
                                </Link>
                              </p>
                            </>
                          ) : (
                            /* ── Cart with items ── */
                            <form className="woocommerce-cart-form">
                              <table className="shop_table shop_table_responsive cart woocommerce-cart-form__contents">
                                <thead>
                                  <tr>
                                    <th className="product-remove"></th>
                                    <th className="product-thumbnail"></th>
                                    <th className="product-name">Product</th>
                                    <th className="product-price">Price</th>
                                    <th className="product-quantity">Quantity</th>
                                    <th className="product-subtotal">Subtotal</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {cartItems.map((item) => (
                                    <tr key={item.id} className="woocommerce-cart-form__cart-item cart_item">
                                      <td className="product-remove">
                                        <button
                                          type="button"
                                          className="remove"
                                          aria-label="Remove this item"
                                          onClick={() => removeItem(item.id)}
                                        >
                                          ×
                                        </button>
                                      </td>
                                      <td className="product-thumbnail">
                                        <a href="#">
                                          <Image
                                            src={item.image}
                                            alt={item.name}
                                            width={80}
                                            height={80}
                                          />
                                        </a>
                                      </td>
                                      <td className="product-name" data-title="Product">
                                        <a href="#">{item.name}</a>
                                      </td>
                                      <td className="product-price" data-title="Price">
                                        <span className="woocommerce-Price-amount amount">
                                          <bdi>
                                            <span className="woocommerce-Price-currencySymbol">NT$</span>
                                            {item.price.toLocaleString()}
                                          </bdi>
                                        </span>
                                      </td>
                                      <td className="product-quantity" data-title="Quantity">
                                        <div className="quantity">
                                          <input
                                            type="number"
                                            className="input-text qty text"
                                            value={item.quantity}
                                            min="1"
                                            step="1"
                                            onChange={(e) => updateQty(item.id, Number(e.target.value))}
                                          />
                                        </div>
                                      </td>
                                      <td className="product-subtotal" data-title="Subtotal">
                                        <span className="woocommerce-Price-amount amount">
                                          <bdi>
                                            <span className="woocommerce-Price-currencySymbol">NT$</span>
                                            {(item.price * item.quantity).toLocaleString()}
                                          </bdi>
                                        </span>
                                      </td>
                                    </tr>
                                  ))}

                                  {/* Coupon + Update row */}
                                  <tr>
                                    <td className="actions" colSpan={6}>
                                      <div className="coupon">
                                        <label htmlFor="coupon_code">Coupon:</label>
                                        <input
                                          type="text"
                                          id="coupon_code"
                                          className="input-text"
                                          name="coupon_code"
                                          placeholder="Coupon code"
                                          value={couponCode}
                                          onChange={(e) => setCouponCode(e.target.value)}
                                        />
                                        <button type="button" className="button">
                                          Apply coupon
                                        </button>
                                      </div>
                                      <button type="button" className="button">
                                        Update cart
                                      </button>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>

                              {/* Cart totals */}
                              <div className="cart-collaterals">
                                <div className="cart_totals">
                                  <h2>Cart totals</h2>
                                  <table className="shop_table shop_table_responsive">
                                    <tbody>
                                      <tr className="cart-subtotal">
                                        <th>Subtotal</th>
                                        <td data-title="Subtotal">
                                          <span className="woocommerce-Price-amount amount">
                                            <bdi>
                                              <span className="woocommerce-Price-currencySymbol">NT$</span>
                                              {subtotal.toLocaleString()}
                                            </bdi>
                                          </span>
                                        </td>
                                      </tr>
                                      <tr className="order-total">
                                        <th>Total</th>
                                        <td data-title="Total">
                                          <strong>
                                            <span className="woocommerce-Price-amount amount">
                                              <bdi>
                                                <span className="woocommerce-Price-currencySymbol">NT$</span>
                                                {subtotal.toLocaleString()}
                                              </bdi>
                                            </span>
                                          </strong>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                  <div className="wc-proceed-to-checkout">
                                    <a href="/checkout" className="checkout-button button alt wc-forward">
                                      Proceed to checkout
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </form>
                          )}
                        </div>
                      </div>
                    </article>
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
