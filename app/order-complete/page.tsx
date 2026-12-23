'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

function OrderCompleteContent() {
  const params = useSearchParams();
  const orderId = params.get('id');

  return (
    <div style={{ textAlign: 'center', padding: '60px 20px', maxWidth: 560, margin: '0 auto' }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
      <h1 style={{ fontSize: 28, fontWeight: 700, color: '#2e7d32', marginBottom: 12 }}>訂單送出成功！</h1>
      <p style={{ color: '#555', lineHeight: 1.7, marginBottom: 8 }}>
        感謝您的訂購！我們已收到您的訂單。
      </p>
      {orderId && (
        <p style={{ color: '#888', fontSize: 13, marginBottom: 24 }}>
          訂單編號：<strong style={{ color: '#333' }}>{orderId}</strong>
        </p>
      )}
      <p style={{ color: '#555', lineHeight: 1.7, marginBottom: 32, fontSize: 14 }}>
        GAMA客服將透過Email或LINE（@gamagroup）與您聯繫，確認付款方式及施工時間。
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/" className="button" style={{ padding: '12px 28px', background: '#086abd', color: '#fff', borderRadius: 4, textDecoration: 'none', fontWeight: 600, fontSize: 14 }}>
          繼續購物
        </Link>
        <a href="https://lin.ee/aoNxmIv" target="_blank" rel="noopener noreferrer"
          style={{ padding: '12px 28px', background: '#06c755', color: '#fff', borderRadius: 4, textDecoration: 'none', fontWeight: 600, fontSize: 14 }}>
          LINE 聯繫客服
        </a>
      </div>
    </div>
  );
}

export default function OrderCompletePage() {
  return (
    <>
      <Header />
      <div id="page" className="site">
        <div id="content" className="site-content">
          <div className="container">
            <Suspense fallback={<div style={{ padding: 60, textAlign: 'center' }}>Loading...</div>}>
              <OrderCompleteContent />
            </Suspense>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
