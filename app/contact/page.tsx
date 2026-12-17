'use client';
import Image from 'next/image';
import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function ContactPage() {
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
                      <h1 className="page-title entry-title">聯絡我們</h1>
                    </header>

                    <div className="entry-content">
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'flex-start', padding: '30px 0' }}>

                        {/* Left — Image */}
                        <div style={{ flex: '1 1 300px', minWidth: '280px' }}>
                          <Image
                            src="/assets/images/cropped-S__26329107.jpg"
                            alt="GAMA 聯絡我們"
                            width={500}
                            height={400}
                            style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
                            priority
                          />
                        </div>

                        {/* Right — Contact Info */}
                        <div style={{ flex: '1 1 300px', minWidth: '280px' }}>
                          <h1 style={{ fontSize: '2rem', marginBottom: '24px' }}>聯絡我們</h1>

                          <ul className="elementor-icon-list-items" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <li className="elementor-icon-list-item" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <i className="fas fa-comment" style={{ color: '#06c755', fontSize: '18px', width: '20px' }}></i>
                              <span>Line ID : @gamagroup</span>
                            </li>
                            <li className="elementor-icon-list-item" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <i className="fas fa-map-marker-alt" style={{ color: '#e74c3c', fontSize: '18px', width: '20px' }}></i>
                              <span>地址：桃園市蘆竹區中正北路1275之21號</span>
                            </li>
                            <li className="elementor-icon-list-item" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <i className="fas fa-headphones" style={{ color: '#3498db', fontSize: '18px', width: '20px' }}></i>
                              <span>電話：(03)321-0066</span>
                            </li>
                            <li className="elementor-icon-list-item" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <i className="fas fa-fax" style={{ color: '#7f8c8d', fontSize: '18px', width: '20px' }}></i>
                              <span>傳真：(03)321-2121</span>
                            </li>
                            <li className="elementor-icon-list-item" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <i className="fab fa-facebook" style={{ color: '#1877f2', fontSize: '18px', width: '20px' }}></i>
                              <span>FB：Gama隔熱紙 / Gama奈米陶瓷隔熱紙 / Gama防爆膜</span>
                            </li>
                            <li className="elementor-icon-list-item" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <i className="fab fa-youtube" style={{ color: '#ff0000', fontSize: '18px', width: '20px' }}></i>
                              <span>YT：Gama隔熱紙 / Gama奈米陶瓷隔熱紙 / Gama防爆膜</span>
                            </li>
                          </ul>
                        </div>

                      </div>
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
