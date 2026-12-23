'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('兩次密碼不一致'); return; }
    if (form.password.length < 6) { setError('密碼至少需要6個字元'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/customer/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }
      router.push('/login?registered=1');
    } catch {
      setError('網路錯誤，請稍後再試');
    } finally {
      setLoading(false);
    }
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <>
      <Header />
      <div id="page" className="site">
        <div id="content" className="site-content inner-page-content">
          <div className="container">
            <section className="wrap-detail-page">
              <h1 className="page-title entry-title">註冊</h1>
              <div className="breadcrumb-wrap">
                <div className="breadcrumbs">
                  <span><Link href="/">GAMA線上商城</Link></span>{' > '}
                  <span>註冊</span>
                </div>
              </div>
              <div className="row">
                <div className="content-area col-12 col-md-6">
                  <main className="site-main">
                    <div className="woocommerce">
                      {error && (
                        <div style={{ padding: '10px 14px', background: '#fff0f0', border: '1px solid #ffcdd2', color: '#c62828', borderRadius: 4, marginBottom: 16, fontSize: 14 }}>
                          {error}
                        </div>
                      )}
                      <form className="woocommerce-form login" onSubmit={handleSubmit}>
                        <p className="woocommerce-form-row form-row">
                          <label htmlFor="name">姓名 <span className="required">*</span></label>
                          <input type="text" id="name" className="woocommerce-Input input-text"
                            value={form.name} onChange={set('name')} required />
                        </p>
                        <p className="woocommerce-form-row form-row">
                          <label htmlFor="email">Email <span className="required">*</span></label>
                          <input type="email" id="email" className="woocommerce-Input input-text"
                            value={form.email} onChange={set('email')} required autoComplete="email" />
                        </p>
                        <p className="woocommerce-form-row form-row">
                          <label htmlFor="phone">手機號碼</label>
                          <input type="tel" id="phone" className="woocommerce-Input input-text"
                            value={form.phone} onChange={set('phone')} />
                        </p>
                        <p className="woocommerce-form-row form-row">
                          <label htmlFor="password">密碼 <span className="required">*</span></label>
                          <input type="password" id="password" className="woocommerce-Input input-text"
                            value={form.password} onChange={set('password')} required minLength={6} autoComplete="new-password" />
                        </p>
                        <p className="woocommerce-form-row form-row">
                          <label htmlFor="confirm">確認密碼 <span className="required">*</span></label>
                          <input type="password" id="confirm" className="woocommerce-Input input-text"
                            value={form.confirm} onChange={set('confirm')} required autoComplete="new-password" />
                        </p>
                        <p className="woocommerce-form-row form-row">
                          <button type="submit" disabled={loading} className="button">
                            {loading ? '註冊中...' : '註冊帳戶'}
                          </button>
                        </p>
                        <p style={{ marginTop: 16, fontSize: 14, color: '#666' }}>
                          已有帳號？<Link href="/login" style={{ color: '#086abd' }}>立即登入</Link>
                        </p>
                      </form>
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
