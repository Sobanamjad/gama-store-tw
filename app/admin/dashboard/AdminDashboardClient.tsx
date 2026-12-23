'use client';
import { signOut } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';

interface Stats {
  totalProducts: number;
  totalCategories: number;
  inStock: number;
  onSale: number;
}

interface RecentProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  salePrice: number | null;
  category: string;
  status: string;
  image: string;
}

interface Props {
  user: { name?: string | null; email?: string | null; image?: string | null } | undefined;
  stats: Stats;
  recentProducts: RecentProduct[];
}

const fmt = (n: number) => 'NT$' + n.toLocaleString('en-US');

export default function AdminDashboardClient({ user, stats, recentProducts }: Props) {
  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f8', fontFamily: 'sans-serif' }}>

      {/* Top Nav */}
      <nav style={{
        background: '#fff',
        borderBottom: '1px solid #e8ecf0',
        padding: '0 32px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Image src="/assets/images/gama-logo110-1.png" alt="GAMA" width={90} height={37} />
          <span style={{ color: '#999', fontSize: '13px' }}>Admin Panel</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '14px', color: '#444' }}>
            👋 {user?.name ?? user?.email}
          </span>
          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            style={{
              padding: '7px 16px',
              background: '#f44336',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              fontWeight: '500',
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>

        {/* Page Title */}
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#1a1a1a', marginBottom: '8px' }}>
          Dashboard
        </h1>
        <p style={{ color: '#888', fontSize: '14px', marginBottom: '32px' }}>
          Welcome back, {user?.name}! Here&apos;s your store overview.
        </p>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginBottom: '36px',
        }}>
          {[
            { label: 'Total Products', value: stats.totalProducts, icon: '📦', color: '#086abd' },
            { label: 'Categories',     value: stats.totalCategories, icon: '🏷️', color: '#7b1fa2' },
            { label: 'In Stock',       value: stats.inStock,         icon: '✅', color: '#2e7d32' },
            { label: 'On Sale',        value: stats.onSale,          icon: '🔥', color: '#e65100' },
          ].map((card) => (
            <div key={card.label} style={{
              background: '#fff',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              borderLeft: `4px solid ${card.color}`,
            }}>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>{card.icon}</div>
              <div style={{ fontSize: '32px', fontWeight: '700', color: card.color }}>{card.value}</div>
              <div style={{ fontSize: '13px', color: '#888', marginTop: '4px' }}>{card.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{
          background: '#fff',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          marginBottom: '32px',
        }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', color: '#1a1a1a' }}>
            Quick Actions
          </h2>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {[
              { label: '🛍️ View Store',    href: '/',                 bg: '#086abd' },
              { label: '📦 All Products',  href: '/admin/products',   bg: '#37474f' },
              { label: '🔗 Navigation',    href: '/admin/navigation', bg: '#7b1fa2' },
              { label: '🦶 Footer',        href: '/admin/footer',     bg: '#00695c' },
            ].map((btn) => (
              <Link key={btn.label} href={btn.href} style={{
                padding: '10px 20px',
                background: btn.bg,
                color: '#fff',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                textDecoration: 'none',
                display: 'inline-block',
              }}>
                {btn.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Products Table */}
        <div style={{
          background: '#fff',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          overflow: 'hidden',
        }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #f0f0f0' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#1a1a1a', margin: 0 }}>
              Recent Products
            </h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#fafafa', borderBottom: '1px solid #eee' }}>
                  {['Image', 'Name', 'Category', 'Price', 'Status'].map((h) => (
                    <th key={h} style={{ padding: '12px 20px', textAlign: 'left', color: '#666', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentProducts.map((p, i) => (
                  <tr key={p.id} style={{ borderBottom: i < recentProducts.length - 1 ? '1px solid #f5f5f5' : 'none' }}>
                    <td style={{ padding: '14px 20px' }}>
                      <Image src={p.image} alt={p.name} width={48} height={48} style={{ objectFit: 'cover', borderRadius: '6px', border: '1px solid #eee' }} />
                    </td>
                    <td style={{ padding: '14px 20px', maxWidth: '280px' }}>
                      <Link href={`/products/${p.slug}`} style={{ color: '#086abd', textDecoration: 'none', fontWeight: '500', fontSize: '13px' }}>
                        {p.name.length > 50 ? p.name.slice(0, 50) + '…' : p.name}
                      </Link>
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{ background: '#e3f2fd', color: '#1565c0', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' }}>
                        {p.category}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', color: '#333', fontWeight: '500' }}>
                      {p.salePrice ? (
                        <span>
                          <del style={{ color: '#aaa', marginRight: '6px' }}>{fmt(p.price)}</del>
                          <span style={{ color: '#e53935' }}>{fmt(p.salePrice)}</span>
                        </span>
                      ) : fmt(p.price)}
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{
                        background: p.status === 'in-stock' ? '#e8f5e9' : '#fce4ec',
                        color:      p.status === 'in-stock' ? '#2e7d32' : '#c62828',
                        padding: '3px 10px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '500',
                      }}>
                        {p.status === 'in-stock' ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
