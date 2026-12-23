'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCustomer } from '@/lib/customerContext';

export default function LoginPage() {
  const router = useRouter();
  const { refresh } = useCustomer();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/customer/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }
      refresh();
      router.push('/account');
    } catch {
      setError('網路錯誤，請稍後再試');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div id="page" className="site">
        <div id="content" className="site-content inner-page-content">
          <div className="container">
            <section className="wrap-detail-page">
              <h1 className="page-title entry-title">登入</h1>
              <div className="breadcrumb-wrap">
                <div className="breadcrumbs">
                  <span><Link href="/">GAMA線上商城</Link></span>{' > '}
                  <span>登入</span>
                </div>
              </div>
              <div className="row">
                <div className="content-area col-12 col-md-6">
                  <main className="site-main">
                    <div className="woocommerce">
                      {error && (
                        <div className="woocommerce-error" style={{ padding: '10px 14px', background: '#fff0f0', border: '1px solid #ffcdd2', color: '#c62828', borderRadius: 4, marginBottom: 16, fontSize: 14 }}>
                          {error}
                        </div>
                      )}
                      <form className="woocommerce-form woocommerce-form-login login" onSubmit={handleSubmit}>
                        <p className="woocommerce-form-row woocommerce-form-row--wide form-row">
                          <label htmlFor="email">Email <span className="required">*</span></label>
                          <input type="email" id="email" className="woocommerce-Input woocommerce-Input--text input-text"
                            value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
                        </p>
                        <p className="woocommerce-form-row woocommerce-form-row--wide form-row">
                          <label htmlFor="password">密碼 <span className="required">*</span></label>
                          <input type="password" id="password" className="woocommerce-Input woocommerce-Input--text input-text"
                            value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" />
                        </p>
                        <p className="form-row">
                          <button type="submit" disabled={loading}
                            className="woocommerce-button button woocommerce-form-login__submit">
                            {loading ? '登入中...' : '登入'}
                          </button>
                        </p>
                        <p style={{ marginTop: 16, fontSize: 14, color: '#666' }}>
                          還沒有帳號？<Link href="/register" style={{ color: '#086abd' }}>立即註冊</Link>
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
