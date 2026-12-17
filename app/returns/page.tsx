'use client';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function ReturnsPage() {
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
                      <h1 className="page-title entry-title">退換貨說明</h1>
                    </header>
                    <div className="entry-content" style={{ padding: '30px 0', maxWidth: '800px' }}>
                      <p style={{ textAlign: 'center', fontWeight: 'bold', marginBottom: '24px' }}>
                        我們出貨前皆會進行嚴格把關與檢查，堅持對產品與顧客負責任的態度；假設您收到的產品有問題，或對於產品使用上有所疑慮，麻煩立即聯絡GAMA客服請求協助。
                      </p>

                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        <li style={{ marginBottom: '24px' }}>
                          <strong style={{ color: '#0000ff' }}>換貨</strong><br />
                          <span>收到商品後如發現有瑕疵破損或配件短缺的狀況，需要辦理換貨，請於到貨後7天內聯絡客服（虛擬服務3天候無法退款），我們將盡速為您處理。</span>
                        </li>

                        <li style={{ marginBottom: '24px' }}>
                          <strong style={{ color: '#0000ff' }}>退貨</strong><br />
                          <span>1. GAMA提供7天免費鑑賞期（含例假日）（虛擬服務3天候無法退款），鑑賞期係供您參考、觀賞、品鑑比較，超過7天原則上不接受任何退貨。</span><br /><br />
                          <span>2. 退換貨（依照退貨程序辦理退貨）時敬請保持原包裝商品的完整，我們完全保障您的購物權益。</span><br /><br />
                          <span>3. 為維護其他消費者之權益，商品退換貨以一次為限。</span>
                        </li>

                        <li style={{ marginBottom: '24px' }}>
                          <strong style={{ color: '#0000ff' }}>注意事項</strong><br />
                          <span>(1) 辦理退貨時，請保持商品之完整性，商品必須為『全新未經使用』，商品包裝完整回收，包含購買商品，內外包裝、型錄等印刷物、附件、贈品、商品外膜等，連同原發票一起退回，若缺件、商品毀損不完整或原發票遺失，恕無法接受退貨。</span><br /><br />
                          <span>(2) 非瑕疵商品退換，GAMA無法負擔運費。</span><br /><br />
                          <span>(3) 請您以送貨廠商使用之包裝紙箱將退貨商品包裝妥當，若原紙箱已遺失，請另使用其他紙箱包覆於商品原廠包裝之外，切勿直接於原廠包裝上黏貼紙張或書寫文字。若原廠包裝損毀將無法退貨或須將損壞費用於退款中扣抵。</span><br /><br />
                          <span>(4) 當您申請退換貨後，請主動向貨運人員索取單據，並保留至退換貨完成，以利日後查詢。</span>
                        </li>

                        <li style={{ marginBottom: '24px' }}>
                          <span><strong>包膜、隔熱紙、鍍膜、改裝、輪胎輪框</strong>等服務類項目不在此限，請以廠商為準。</span>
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
