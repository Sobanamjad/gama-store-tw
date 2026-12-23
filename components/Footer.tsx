'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface FooterItem {
  id: string;
  label: string;
  href: string | null;
  column: number;
  order: number;
}

const COLUMN_TITLES: Record<number, string> = {
  1: 'GAMA 隔熱紙方案',
  2: 'GAMA 車漆保護',
  3: 'GAMA 配件 & 電池',
  4: '購物需知',
};

export default function Footer() {
  const [footerItems, setFooterItems] = useState<FooterItem[]>([]);

  useEffect(() => {
    fetch('/api/footer')
      .then((r) => r.json())
      .then((data: FooterItem[]) => {
        if (Array.isArray(data)) setFooterItems(data);
      })
      .catch(() => setFooterItems([]));
  }, []);

  // Group by column
  const columns = [1, 2, 3, 4].map((col) =>
    footerItems.filter((i) => i.column === col).sort((a, b) => a.order - b.order)
  );

  const hasItems = footerItems.length > 0;

  return (
    <footer id="colophon" className="site-footer site-footer-three">
      <div className="site-footer-inner">

        {/* Main footer columns */}
        {hasItems && (
          <div className="container" style={{ paddingTop: '48px', paddingBottom: '32px' }}>
            <div className="row">
              {/* Logo col */}
              <div className="col-lg-3 col-md-6" style={{ marginBottom: '32px' }}>
                <Link href="/">
                  <Image
                    src="/assets/images/gama-logo110-1.png"
                    alt="GAMA"
                    width={110}
                    height={45}
                    style={{ marginBottom: '16px' }}
                  />
                </Link>
                <p style={{ color: '#aaa', fontSize: '13px', lineHeight: '1.7', marginTop: '12px' }}>
                  GAMA 隔熱紙 — 台灣頂級汽車隔熱紙品牌，
                  提供專業施工與線上購物服務。
                </p>
                <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
                  <a href="https://lin.ee/aoNxmIv" target="_blank" rel="noopener noreferrer"
                    style={{ background: '#06c755', color: '#fff', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', textDecoration: 'none', fontWeight: '600' }}>
                    LINE @gamagroup
                  </a>
                </div>
              </div>

              {/* Dynamic columns */}
              {columns.map((items, idx) => (
                <div key={idx} className="col-lg-2 col-md-6" style={{ marginBottom: '32px' }}>
                  <h4 style={{ color: '#fff', fontSize: '13px', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '16px', borderBottom: '1px solid #333', paddingBottom: '8px' }}>
                    {COLUMN_TITLES[idx + 1]}
                  </h4>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                    {items.map((item) => (
                      <li key={item.id} style={{ marginBottom: '8px' }}>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            style={{ color: '#aaa', fontSize: '13px', textDecoration: 'none', transition: 'color 0.2s' }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = '#aaa')}
                          >
                            {item.label}
                          </a>
                        ) : (
                          <span style={{ color: '#666', fontSize: '13px' }}>{item.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom bar */}
        <div className="bottom-footer" style={{ borderTop: '1px solid #2a2a2a' }}>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-12 text-center">
                <div className="footer-desc-wrap">
                  <div className="site-info" style={{ padding: '16px 0', fontSize: '13px', color: '#888' }}>
                    Copyright © 2026 GAMA Store. All rights reserved.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
