'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { navigation } from '@/lib/navigation';

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };
  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  return (
    <>
      {/* ════════════════════════════════════════
          HEADER — absolute, sits on top of hero
      ════════════════════════════════════════ */}
      <header style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        width: '100%',
      }}>

        {/* Search overlay */}
        {searchOpen && (
          <div style={{ background: 'rgba(255,255,255,0.97)', padding: '12px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 12 }}>
              <form style={{ display: 'flex', flex: 1, border: '1px solid #ccc', borderRadius: 4 }}>
                <input
                  type="search"
                  placeholder="搜尋產品..."
                  autoFocus
                  style={{ flex: 1, padding: '8px 14px', outline: 'none', fontSize: 14, background: 'transparent', color: '#333' }}
                />
                <button type="submit" style={{ padding: '0 14px', color: '#666', background: 'none', border: 'none', cursor: 'pointer' }}>
                  <i className="fas fa-search" />
                </button>
              </form>
              <button onClick={() => setSearchOpen(false)} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: '#999' }}>
                <i className="fas fa-times" />
              </button>
            </div>
          </div>
        )}

        {/* ── Main bar ── */}
        <div style={{ padding: '18px 24px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>

            {/* Logo */}
            <a href="https://www.gama.tw/" target="_blank" rel="noopener noreferrer" style={{ flexShrink: 0, lineHeight: 0 }}>
              <Image
                src="/assets/images/gama-logo110-1.png"
                alt="GAMA"
                width={110}
                height={45}
                priority
              />
            </a>

            {/* ── Desktop nav ── */}
            {!isMobile && (
              <nav style={{ display: 'flex', alignItems: 'center', flex: 1, justifyContent: 'center' }}>
                {navigation.map((item) => (
                  <div
                    key={item.label}
                    style={{ position: 'relative' }}
                    onMouseEnter={() => item.children && handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <a
                      href={item.href ?? '#'}
                      target={item.href?.startsWith('http') ? '_blank' : undefined}
                      rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '8px 12px',
                        fontSize: 13,
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        color: item.label === 'GAMA 商城' ? '#086abd' : '#fff',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) => { if (item.label !== 'GAMA 商城') (e.currentTarget as HTMLElement).style.color = '#086abd'; }}
                      onMouseLeave={(e) => { if (item.label !== 'GAMA 商城') (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                    >
                      {item.label}
                      {item.children && <i className="fas fa-caret-down" style={{ fontSize: 9, opacity: 0.8 }} />}
                    </a>

                    {/* Dropdown */}
                    {item.children && openDropdown === item.label && (
                      <ul style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        minWidth: 170,
                        background: '#fff',
                        boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                        borderTop: '2px solid #086abd',
                        zIndex: 100,
                        listStyle: 'none',
                        margin: 0,
                        padding: '4px 0',
                      }}>
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a
                              href={child.href ?? '#'}
                              target={child.href?.startsWith('http') ? '_blank' : undefined}
                              rel={child.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                              style={{ display: 'block', padding: '9px 16px', fontSize: 13, color: '#444', textDecoration: 'none' }}
                              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#086abd'; (e.currentTarget as HTMLElement).style.background = '#f5f5f5'; }}
                              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#444'; (e.currentTarget as HTMLElement).style.background = 'none'; }}
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </nav>
            )}

            {/* ── Right: search + mobile hamburger ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
              {!isMobile && (
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  aria-label="Search"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', fontSize: 15, padding: 4 }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#086abd'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                >
                  <i className="fas fa-search" />
                </button>
              )}

              {isMobile && (
                <button
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open menu"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 5, padding: 4 }}
                >
                  <span style={{ display: 'block', width: 24, height: 2, background: '#fff' }} />
                  <span style={{ display: 'block', width: 24, height: 2, background: '#fff' }} />
                  <span style={{ display: 'block', width: 24, height: 2, background: '#fff' }} />
                </button>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* ════════════════ MOBILE DRAWER ════════════════ */}
      {mobileOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex' }}>
          <div
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }}
            onClick={() => setMobileOpen(false)}
          />
          <div style={{
            position: 'relative', marginLeft: 'auto', width: 280, maxWidth: '100%',
            background: '#fff', height: '100%', overflowY: 'auto', boxShadow: '0 0 24px rgba(0,0,0,0.2)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #eee' }}>
              <Image src="/assets/images/gama-logo110-1.png" alt="GAMA" width={90} height={36} />
              <button onClick={() => setMobileOpen(false)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#999' }}>
                <i className="fas fa-times" />
              </button>
            </div>

            {/* Mobile search */}
            <div style={{ padding: '12px 20px', borderBottom: '1px solid #eee' }}>
              <form style={{ display: 'flex', border: '1px solid #ddd', borderRadius: 4 }}>
                <input type="search" placeholder="搜尋..." style={{ flex: 1, padding: '8px 12px', fontSize: 13, outline: 'none', color: '#333' }} />
                <button type="submit" style={{ padding: '0 12px', background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}>
                  <i className="fas fa-search" />
                </button>
              </form>
            </div>

            <nav>
              {navigation.map((item) => (
                <div key={item.label} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <a
                    href={item.href ?? '#'}
                    target={item.href?.startsWith('http') ? '_blank' : undefined}
                    rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                    style={{
                      display: 'block', padding: '12px 20px', fontSize: 13, fontWeight: 500,
                      color: item.label === 'GAMA 商城' ? '#086abd' : '#333', textDecoration: 'none',
                    }}
                    onClick={() => !item.children && !item.href?.startsWith('http') && setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                  {item.children && (
                    <div style={{ background: '#fafafa', paddingLeft: 36, paddingBottom: 4 }}>
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href ?? '#'}
                          target={child.href?.startsWith('http') ? '_blank' : undefined}
                          rel={child.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                          style={{ display: 'block', padding: '8px 20px 8px 0', fontSize: 13, color: '#555', textDecoration: 'none' }}
                          onClick={() => !child.href?.startsWith('http') && setMobileOpen(false)}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
