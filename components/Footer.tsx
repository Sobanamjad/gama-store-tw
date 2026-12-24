'use client';

import { useState, useEffect } from 'react';

interface FooterItem {
  id: string;
  label: string;
  href: string | null;
  column: number;
  order: number;
}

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

  // API already returns items ordered by column, then order —
  // rendered as one flat horizontal menu, exactly like the original theme footer.
  const menuItems = [...footerItems].sort(
    (a, b) => a.column - b.column || a.order - b.order
  );

  return (
    <footer id="colophon" className="site-footer site-footer-three">
      <div className="site-footer-inner">

        <div className="bottom-footer">
          <div className="container">
            <div className="row align-items-center">

              <div className="col-lg-12 text-center">
                <div className="footer-desc-wrap">

                  <div className="site-info">
                    Copyright © 2026 GAMA Store. All rights reserved.
                  </div>

                  <div className="footer-menu">
                    <div className="menu-main-container">
                      <ul id="footer-menu" className="menu">
                        {menuItems.map((item) => (
                          <li key={item.id} className="menu-item menu-item-type-custom menu-item-object-custom">
                            {item.href ? (
                              <a
                                href={item.href}
                                target={item.href.startsWith('http') ? '_blank' : undefined}
                                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              >
                                {item.label}
                              </a>
                            ) : (
                              <a href="#">{item.label}</a>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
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
