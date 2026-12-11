import { navigation } from '@/lib/navigation';

export default function Footer() {
  return (
    <footer id="colophon" className="site-footer site-footer-three">
      <div className="site-footer-inner">
        <div className="bottom-footer">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-12 text-center">
                <div className="footer-desc-wrap">
                  <div className="site-info">
                    Copyright © 2026 Bosa Store. Powered by <a href="//bosathemes.com" target="_blank">Bosa Themes</a>
                  </div>
                  <div className="footer-menu">
                    <ul>
                      {navigation.map((item, index) => (
                        <li key={index} className="menu-item menu-item-type-custom menu-item-object-custom">
                          {item.href ? (
                            <a
                              href={item.href}
                              target={item.href?.startsWith('http') ? '_blank' : undefined}
                              rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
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
    </footer>
  );
}
