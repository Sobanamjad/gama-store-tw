'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/lib/cartContext';
import { useCustomer } from '@/lib/customerContext';

const fmt = (n: number) => 'NT$' + n.toLocaleString();

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clearCart } = useCart();
  const { customer } = useCustomer();

  const [form, setForm] = useState({
    name: customer?.name || '',
    email: customer?.email || '',
    phone: '',
    address: '',
    note: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) { setError('購物車是空的'); return; }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName: form.name,
          guestEmail: form.email,
          guestPhone: form.phone,
          address: form.address,
          note: form.note,
          items: items.map(i => ({
            productId: i.productId,
            name: i.name,
            image: i.image,
            price: i.price,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }
      clearCart();
      router.push(`/order-complete?id=${data.orderId}`);
    } catch {
      setError('訂單送出失敗，請稍後再試');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <>
        <Header />
        <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
          <p>購物車是空的。</p>
          <Link href="/" className="button">返回商城</Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div id="page" className="site product-page-content">
        <div id="content" className="site-content">
          <div className="container">
            <section className="wrap-detail-page">
              <h1 className="page-title entry-title">結帳</h1>
              <div className="breadcrumb-wrap">
                <div className="breadcrumbs">
                  <span><Link href="/">GAMA線上商城</Link></span>{' > '}
                  <span><Link href="/cart">購物車</Link></span>{' > '}
                  <span className="current-item">結帳</span>
                </div>
              </div>

              <div className="woocommerce">
                {error && (
                  <div style={{ padding: '10px 14px', background: '#fff0f0', border: '1px solid #ffcdd2', color: '#c62828', borderRadius: 4, marginBottom: 20, fontSize: 14 }}>
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row" style={{ gap: '24px', display: 'flex', flexWrap: 'wrap' }}>

                    {/* Billing details */}
                    <div style={{ flex: '1 1 400px' }}>
                      <h3>購買人資料</h3>
                      <div className="woocommerce-billing-fields">
                        {[
                          { label: '姓名', key: 'name', type: 'text', required: true },
                          { label: 'Email', key: 'email', type: 'email', required: true },
                          { label: '手機號碼', key: 'phone', type: 'tel', required: false },
                          { label: '地址', key: 'address', type: 'text', required: false },
                        ].map(({ label, key, type, required }) => (
                          <p key={key} className="woocommerce-form-row form-row">
                            <label>{label} {required && <span className="required">*</span>}</label>
                            <input
                              type={type}
                              className="woocommerce-Input input-text"
                              value={form[key as keyof typeof form]}
                              onChange={set(key as keyof typeof form)}
                              required={required}
                            />
                          </p>
                        ))}
                        <p className="woocommerce-form-row form-row">
                          <label>備註</label>
                          <textarea
                            className="woocommerce-Input input-text"
                            value={form.note}
                            onChange={set('note')}
                            rows={3}
                            style={{ width: '100%', padding: '8px 12px', border: '1px solid #ddd', borderRadius: 4, resize: 'vertical' }}
                          />
                        </p>
                      </div>
                    </div>

                    {/* Order summary */}
                    <div style={{ flex: '1 1 320px' }}>
                      <h3>訂單摘要</h3>
                      <table className="shop_table woocommerce-checkout-review-order-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                        <thead>
                          <tr>
                            <th style={{ padding: '8px 0', borderBottom: '1px solid #eee', textAlign: 'left' }}>商品</th>
                            <th style={{ padding: '8px 0', borderBottom: '1px solid #eee', textAlign: 'right' }}>小計</th>
                          </tr>
                        </thead>
                        <tbody>
                          {items.map(item => (
                            <tr key={item.productId}>
                              <td style={{ padding: '10px 0', borderBottom: '1px solid #f5f5f5', display: 'flex', alignItems: 'center', gap: 10 }}>
                                <Image src={item.image} alt={item.name} width={40} height={40} style={{ objectFit: 'cover', borderRadius: 4, border: '1px solid #eee' }} />
                                <span>{item.name.length > 30 ? item.name.slice(0, 30) + '…' : item.name} × {item.quantity}</span>
                              </td>
                              <td style={{ padding: '10px 0', borderBottom: '1px solid #f5f5f5', textAlign: 'right', whiteSpace: 'nowrap' }}>
                                {fmt(item.price * item.quantity)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr>
                            <th style={{ padding: '12px 0', borderTop: '2px solid #333', fontSize: 16 }}>總計</th>
                            <td style={{ padding: '12px 0', borderTop: '2px solid #333', textAlign: 'right', fontWeight: 700, fontSize: 18, color: '#EB5A3E' }}>
                              {fmt(total)}
                            </td>
                          </tr>
                        </tfoot>
                      </table>

                      {/* Payment note */}
                      <div style={{ background: '#f9f9f9', border: '1px solid #eee', borderRadius: 4, padding: '14px', marginTop: 16, fontSize: 13, color: '#555', lineHeight: 1.6 }}>
                        <strong>付款方式</strong><br />
                        訂單送出後，GAMA客服將透過Email或LINE與您聯繫確認付款方式（ATM轉帳 / 信用卡 / 超商取貨付款）。
                      </div>

                      <button type="submit" disabled={loading}
                        className="button alt"
                        style={{ width: '100%', marginTop: 16, padding: '14px', fontSize: 16, fontWeight: 600, background: loading ? '#90a4ae' : '#086abd', color: '#fff', border: 'none', borderRadius: 4, cursor: loading ? 'not-allowed' : 'pointer' }}>
                        {loading ? '送出中...' : '確認送出訂單'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
