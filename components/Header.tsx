'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { navigation } from '@/lib/navigation';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header id="masthead" className="site-header header-two">
        <div className="overlay-header">
          {/* Top Header */}
          <div className="top-header">
            <div className="top-header-inner">
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-lg-8 d-none d-lg-block">
                    <div className="header-contact">
                      <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="header-icons">
                      <div id="search-form" className="header-search-wrap d-none d-lg-inline-block">
                        <button className="search-icon" onClick={() => setSearchOpen(!searchOpen)}>
                          <span className="fas fa-search"></span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Header Search Form */}
              <div className={`header-search ${searchOpen ? 'active' : ''}`}>
                <div className="container">
                  <form role="search" method="get" className="search-form" action="#">
                    <label>
                      <span className="screen-reader-text">搜尋關鍵字:</span>
                      <input type="search" className="search-field" placeholder="搜尋..." defaultValue="" name="s" readOnly />
                    </label>
                    <input type="submit" className="search-submit" value="搜尋" />
                    <button type="submit" className="search-button">
                      <span className="fas fa-search"></span>
                    </button>
                  </form>
                  <button className="close-button" onClick={() => setSearchOpen(false)}>
                    <span className="fas fa-times"></span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Header */}
          <div className="bottom-header header-image-wrap fixed-header">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-3">
                  <div className="site-branding">
                    <Link href="/" rel="home">
                      <Image
                        src="/assets/images/gama-logo110-1.png"
                        alt="GAMA Store"
                        width={200}
                        height={60}
                        id="headerLogo"
                      />
                    </Link>
                  </div>
                  <div className="mobile-menu-container"></div>
                </div>
                <div className="col-lg-9 d-none d-lg-block">
                  <div className="main-navigation-wrap">
                    <nav id="site-navigation" className="main-navigation">
                      <button className="menu-toggle" aria-controls="primary-menu" aria-expanded="false">Primary Menu</button>
                      <ul id="primary-menu" className="menu nav-menu">
                        {navigation.map((item, index) => (
                          <li
                            key={index}
                            className={`menu-item menu-item-type-custom menu-item-object-custom ${item.children ? 'menu-item-has-children' : ''} ${index === 1 ? 'current-menu-item current_page_item menu-item-home' : ''}`}
                            onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                            onMouseLeave={() => setActiveDropdown(null)}
                          >
                            {item.href ? (
                              <Link href={item.href} aria-current={index === 1 ? "page" : undefined}>{item.label}</Link>
                            ) : (
                              <a href="#">{item.label}</a>
                            )}
                            {item.children && (
                              <ul className="sub-menu">
                                {item.children.map((child, childIndex) => (
                                  <li key={childIndex} className="menu-item menu-item-type-custom menu-item-object-custom">
                                    {child.href ? (
                                      <Link href={child.href}>{child.label}</Link>
                                    ) : (
                                      <a href="#">{child.label}</a>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
            <div className="overlay"></div>
          </div>
        </div>
      </header>

      {/* Offcanvas Menu */}
      <div id="offcanvas-menu" className={`offcanvas-menu-wrap ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="close-offcanvas-menu">
          <button className="fas fa-times" onClick={() => setMobileMenuOpen(false)}></button>
        </div>
        <div className="offcanvas-menu-inner">
          <div className="offcanvas-menu-content">
            <div className="header-search-wrap d-lg-none">
              <form role="search" method="get" className="search-form" action="#">
                <label>
                  <span className="screen-reader-text">搜尋關鍵字:</span>
                  <input type="search" className="search-field" placeholder="搜尋..." defaultValue="" name="s" readOnly />
                </label>
                <input type="submit" className="search-submit" value="搜尋" />
                <button type="submit" className="search-button">
                  <span className="fas fa-search"></span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
