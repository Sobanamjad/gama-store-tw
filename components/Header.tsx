'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { navigation } from '@/lib/navigation';
import type { NavItem } from '@/lib/types';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const handleMouseEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };
  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  return (
    <>
      <header id="masthead" className="site-header header-two">
        <div className="overlay-header">

          {/* ── TOP HEADER: search icon ── */}
          <div className={`top-header${!isHomePage ? ' d-none' : ''}`}>
            <div className="top-header-inner">
              <div className="container">
                <div className="row align-items-center">
                  {/* left col – empty (contact info not used) */}
                  <div className="col-lg-8 d-none d-lg-block">
                    <div className="header-contact"><ul><li></li></ul></div>
                  </div>
                  {/* right col – search icon */}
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

              {/* search form dropdown */}
              <div className={`header-search${searchOpen ? ' active' : ''}`}>
                <div className="container">
                  <form role="search" method="get" className="search-form" action="/">
                    <label>
                      <span className="screen-reader-text">搜尋關鍵字:</span>
                      <input type="search" className="search-field" placeholder="搜尋..." name="s" defaultValue="" />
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
          {/* ── END TOP HEADER ── */}

          {/* ── BOTTOM HEADER: logo + nav in one row ── */}
          <div
            className="bottom-header header-image-wrap fixed-header"
            style={!isHomePage ? {
              backgroundColor: '#fff',
              position: 'fixed',
              top: 0, left: 0, right: 0,
              zIndex: 999,
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            } : {}}
          >
            <div className="container">
              <div className="row align-items-center">

                {/* Logo col */}
                <div className="col-lg-3">
                  <div className="site-branding">
                    <Link href="/" rel="home">
                      <Image
                        src="/assets/images/gama-logo110-1.png"
                        id="headerLogo"
                        alt="GAMA"
                        width={110}
                        height={45}
                        priority
                      />
                    </Link>
                  </div>

                  {/* Mobile hamburger – shown only on small screens */}
                  <div className="mobile-menu-container">
                    <div className="slicknav_menu">
                      <a
                        href="#"
                        aria-haspopup="true"
                        role="button"
                        className="slicknav_btn slicknav_collapsed"
                        onClick={(e) => { e.preventDefault(); setMobileOpen(true); }}
                      >
                        <span className="slicknav_menutxt">MENU</span>
                        <span className="slicknav_icon">
                          <span className="slicknav_icon-bar"></span>
                          <span className="slicknav_icon-bar"></span>
                          <span className="slicknav_icon-bar"></span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Nav col – desktop only */}
                <div className="col-lg-9 d-none d-lg-block">
                  <div className="main-navigation-wrap">
                    <nav id="site-navigation" className="main-navigation">
                      <ul id="primary-menu" className="menu nav-menu">
                        {navigation.map((item) => (
                          <NavMenuItem
                            key={item.label}
                            item={item}
                            openDropdown={openDropdown}
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                          />
                        ))}
                      </ul>
                    </nav>
                  </div>
                </div>

              </div>
            </div>
          </div>
          {/* ── END BOTTOM HEADER ── */}

        </div>
      </header>

      {/* ── MOBILE SLIDE-IN MENU ── */}
      {mobileOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex' }}>
          <div
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }}
            onClick={() => setMobileOpen(false)}
          />
          <div style={{
            position: 'relative', marginLeft: 'auto',
            width: 300, maxWidth: '90%',
            background: '#fff', height: '100%', overflowY: 'auto',
          }}>
            {/* header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #eee' }}>
              <Image src="/assets/images/gama-logo110-1.png" alt="GAMA" width={90} height={37} />
              <button
                onClick={() => setMobileOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#999' }}
              >
                <i className="fas fa-times" />
              </button>
            </div>

            {/* nav links */}
            <nav>
              <ul className="slicknav_nav" role="menu" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {navigation.map((item) => (
                  <MobileMenuItem key={item.label} item={item} onClose={() => setMobileOpen(false)} />
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

/* ── Desktop nav item (supports 3 levels via recursion) ── */
function NavMenuItem({
  item,
  openDropdown,
  onMouseEnter,
  onMouseLeave,
}: {
  item: NavItem;
  openDropdown: string | null;
  onMouseEnter: (label: string) => void;
  onMouseLeave: () => void;
}) {
  const [openChild, setOpenChild] = useState<string | null>(null);
  const childTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChildEnter = (label: string) => {
    if (childTimer.current) clearTimeout(childTimer.current);
    setOpenChild(label);
  };
  const handleChildLeave = () => {
    childTimer.current = setTimeout(() => setOpenChild(null), 150);
  };

  return (
    <li
      className={`menu-item${item.children ? ' menu-item-has-children' : ''}`}
      onMouseEnter={() => item.children && onMouseEnter(item.label)}
      onMouseLeave={() => item.children && onMouseLeave()}
    >
      <a href={item.href ?? '#'}>{item.label}</a>
      {item.children && openDropdown === item.label && (
        <ul className="sub-menu">
          {item.children.map((child) => (
            <li
              key={child.label}
              className={`menu-item${child.children ? ' menu-item-has-children' : ''}`}
              style={{ position: 'relative' }}
              onMouseEnter={() => child.children && handleChildEnter(child.label)}
              onMouseLeave={() => child.children && handleChildLeave()}
            >
              <a href={child.href ?? '#'}>{child.label}</a>
              {child.children && openChild === child.label && (
                <ul className="sub-menu sub-menu-level-3">
                  {child.children.map((grandchild) => (
                    <li key={grandchild.label} className="menu-item">
                      <a href={grandchild.href ?? '#'}>{grandchild.label}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/* ── Mobile menu item with expand/collapse ── */
function MobileMenuItem({
  item,
  onClose,
}: {
  item: { label: string; href?: string; children?: { label: string; href?: string }[] };
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);

  const liStyle: React.CSSProperties = {
    borderBottom: '1px solid #eee',
  };
  const rowStyle: React.CSSProperties = {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  };
  const aStyle: React.CSSProperties = {
    display: 'block', padding: '10px 20px', color: '#333', textDecoration: 'none', flex: 1,
  };
  const toggleStyle: React.CSSProperties = {
    padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer', color: '#999',
  };

  return (
    <li style={liStyle} role="menuitem">
      {item.children ? (
        <>
          <div style={rowStyle}>
            <a href={item.href ?? '#'} style={aStyle}>{item.label}</a>
            <button style={toggleStyle} onClick={() => setOpen(!open)} aria-label="expand">
              <i className={`fa fa-${open ? 'minus' : 'plus'}`} />
            </button>
          </div>
          {open && (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, background: '#f9f9f9' }}>
              {item.children.map((child) => (
                <li key={child.label} style={{ borderTop: '1px solid #eee' }}>
                  <a
                    href={child.href ?? '#'}
                    style={{ ...aStyle, paddingLeft: 32, fontSize: 14 }}
                    onClick={onClose}
                  >
                    {child.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <a href={item.href ?? '#'} style={aStyle} onClick={onClose}>{item.label}</a>
      )}
    </li>
  );
}
