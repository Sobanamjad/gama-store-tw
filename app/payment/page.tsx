'use client';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function PaymentPage() {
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
                      <h1 className="page-title entry-title">付款方式</h1>
                    </header>
                    <div className="entry-content" style={{ padding: '30px 0', maxWidth: '800px' }}>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        <li style={{ marginBottom: '24px' }}>
                          <strong style={{ color: '#0000ff' }}>信用卡即時線上一次刷卡付款</strong><br />
                          <span>方便又好用的付款方式，當您選擇線上刷卡方式進行交易時，作業流程透過SSL加密機制，保障您的個人隱私資料。</span>
                        </li>
                        <li style={{ marginBottom: '24px' }}>
                          <strong style={{ color: '#0000ff' }}>超商取貨付款</strong><br />
                          <span>適合不方便在家收貨或者不方便使用ATM與無信用卡的消費者，商品金額需【10000元以下】。</span>
                        </li>
                        <li style={{ marginBottom: '24px' }}>
                          <strong style={{ color: '#0000ff' }}>ATM付款</strong><br />
                          <span>使用ATM付款方式只需將訂單款項透過實體/網路ATM或者網路銀行直接匯入系統指定帳號即可完成付款。</span>
                        </li>
                      </ul>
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
