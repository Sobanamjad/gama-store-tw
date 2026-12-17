'use client';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function ShippingPage() {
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
                      <h1 className="page-title entry-title">運送方式</h1>
                    </header>
                    <div className="entry-content" style={{ padding: '30px 0', maxWidth: '800px' }}>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        <li style={{ marginBottom: '24px' }}>
                          <strong style={{ color: '#0000ff' }}>配送方式</strong><br />
                          <span>1. 凡選擇【宅配】，皆使用順豐速運、大榮貨運快速配送。</span><br />
                          <span>2. 凡選擇【郵局】，皆使用郵局配送。</span><br />
                          <span>3. 【7-11 / 全家 / 萊爾富 超商取貨】有材積與重量限制，商品金額需【10000元以下】。</span>
                        </li>
                        <li style={{ marginBottom: '24px' }}>
                          <strong style={{ color: '#0000ff' }}>配送時間</strong><br />
                          <span>除特殊原因外（預購、特別訂製商品除外），一般在訂單確認後 5-7 天內（不含例假日）將貨品運送到指定地點。</span>
                        </li>
                        <li style={{ marginBottom: '24px' }}>
                          <strong style={{ color: '#0000ff' }}>配送範圍</strong><br />
                          <span>限台灣本島各縣市（不含郵政信箱）。如無法接受您的訂單，將於收到您的訂單後三個工作日內通知您。但法令另有規定者除外。</span>
                        </li>
                        <li style={{ marginBottom: '24px' }}>
                          <span>備註：送貨時間可能會因天氣及交通等不可抗力之因素而有所影響。</span>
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
