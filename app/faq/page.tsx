'use client';
import { useState } from 'react';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

const faqs = [
  {
    q: '預約問題',
    a: '以下為GAMA STORE訂購之常見問題，如有其他協力廠商之問題，請加入官方LINE : @gamagroup，可以直接聯絡GAMA官方客服。',
  },
  {
    q: '該如何修改、合併與取消訂單？',
    a: '客戶無法自行修改與取消訂單，請與聯絡LINE : @gamagroup，客服人員會優先協助處理。',
  },
  {
    q: '訂單超過配送時間還沒收到商品？',
    a: '請您加入官方LINE : @gamagroup與我們聯絡，我們將儘速為您查詢商品狀況。',
  },
  {
    q: '購物完成時，一直沒有收到確認信怎麼辦？',
    a: '由於某些信箱會有阻擋廣告信的功能，從我們系統自動寄出的信件有可能會被當成廣告信或垃圾信件處理。若於24小時內仍未收到，煩請聯絡LINE: @gamagroup',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <StandardHeader />
      <div id="page" className="site">
        <a className="skip-link screen-reader-text" href="#content">Skip to content</a>
        <div id="content" className="site-content">
          <div className="container">
            <div className="row">
              <div id="primary" className="content-area col-12">
                <main id="main" className="site-main" role="main">
                  <article className="page type-page">
                    <header className="entry-header">
                      <h1 className="page-title entry-title">常見問題 FAQ</h1>
                    </header>
                    <div className="entry-content" style={{ padding: '30px 0', maxWidth: '800px' }}>
                      {faqs.map((faq, i) => (
                        <div key={i} style={{ borderBottom: '1px solid #eee', marginBottom: '8px' }}>
                          <button
                            onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            style={{
                              width: '100%',
                              textAlign: 'left',
                              padding: '16px 12px',
                              background: openIndex === i ? '#f5f5f5' : '#fff',
                              border: 'none',
                              cursor: 'pointer',
                              fontWeight: 'bold',
                              fontSize: '15px',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                            }}
                          >
                            {faq.q}
                            <i className={`fas fa-${openIndex === i ? 'minus' : 'plus'}`} style={{ color: '#999' }} />
                          </button>
                          {openIndex === i && (
                            <div style={{ padding: '12px 16px 20px', color: '#333', lineHeight: '1.7' }}>
                              {faq.a}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </article>
                </main>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
