'use client';
import { signOut } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import {
  IconStore, IconBox, IconMenu, IconFooter,
  IconTag, IconCheck, IconFire, IconLogout, IconUser,
} from '@/components/admin/Icons';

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

const statCards = (stats: Stats) => [
  { label: 'Total Products', value: stats.totalProducts, icon: <IconBox size={20} />, color: '#086abd' },
  { label: 'Categories',     value: stats.totalCategories, icon: <IconTag size={20} />, color: '#7b1fa2' },
  { label: 'In Stock',       value: stats.inStock, icon: <IconCheck size={20} />, color: '#2e7d32' },
  { label: 'On Sale',        value: stats.onSale, icon: <IconFire size={20} />, color: '#e65100' },
];

const quickActions = [
  { label: 'View Store',   href: '/',                 bg: '#086abd', icon: <IconStore size={15} /> },
  { label: 'Products',     href: '/admin/products',   bg: '#37474f', icon: <IconBox size={15} /> },
  { label: 'Navigation',   href: '/admin/navigation', bg: '#7b1fa2', icon: <IconMenu size={15} /> },
  { label: 'Footer',       href: '/admin/footer',     bg: '#00695c', icon: <IconFooter size={15} /> },
];

export default function AdminDashboardClient({ user, stats, recentProducts }: Props) {
  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f8', fontFamily: 'sans-serif' }}>

      {/* Top Nav */}
      <nav style={{
        background: '#fff', borderBottom: '1px solid #e8ecf0',
        padding: '0 32px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Image src="/assets/images/gama-logo110-1.png" alt="GAMA" width={90} height={37} />
          <span style={{ color: '#bbb', fontSize: 13 }}>Admin Panel</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#444' }}>
            <IconUser size={15} />
            <span>{user?.name ?? user?.email}</span>
          </div>
          <button onClick={() => signOut({ callbackUrl: '/admin/login' })}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: '#f44336', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>
            <IconLogout size={14} />
            Logout
          </button>
        </div>
      </nav>

      <div style={{ padding: 32, maxWidth: 1200, margin: '0 auto' }}>

        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1a1a1a', marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: '#888', fontSize: 14, marginBottom: 32 }}>
          Welcome back, {user?.name}.
        </p>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 32 }}>
          {statCards(stats).map((card) => (
            <div key={card.label} style={{
              background: '#fff', borderRadius: 12, padding: 24,
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              borderLeft: `4px solid ${card.color}`,
            }}>
              <div style={{ color: card.color, marginBottom: 10 }}>{card.icon}</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: card.color }}>{card.value}</div>
              <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>{card.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: 32 }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, color: '#1a1a1a' }}>Quick Actions</h2>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {quickActions.map((btn) => (
              <Link key={btn.label} href={btn.href} style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                padding: '9px 18px', background: btn.bg, color: '#fff',
                borderRadius: 8, fontSize: 13, fontWeight: 500, textDecoration: 'none',
              }}>
                {btn.icon}
                {btn.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Products */}
        <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          <div style={{ padding: '18px 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: '#1a1a1a', margin: 0 }}>Recent Products</h2>
            <Link href="/admin/products" style={{ fontSize: 13, color: '#086abd', textDecoration: 'none', fontWeight: 500 }}>View all</Link>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ background: '#fafafa', borderBottom: '1px solid #eee' }}>
                  {['', 'Name', 'Category', 'Price', 'Status'].map((h) => (
                    <th key={h} style={{ padding: '11px 20px', textAlign: 'left', color: '#666', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentProducts.map((p, i) => (
                  <tr key={p.id} style={{ borderBottom: i < recentProducts.length - 1 ? '1px solid #f5f5f5' : 'none' }}>
                    <td style={{ padding: '12px 20px' }}>
                      <Image src={p.image} alt={p.name} width={44} height={44} style={{ objectFit: 'cover', borderRadius: 6, border: '1px solid #eee' }} />
                    </td>
                    <td style={{ padding: '12px 20px', maxWidth: 280 }}>
                      <Link href={`/products/${p.slug}`} target="_blank" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: 13 }}>
                        {p.name.length > 50 ? p.name.slice(0, 50) + '…' : p.name}
                      </Link>
                    </td>
                    <td style={{ padding: '12px 20px' }}>
                      <span style={{ background: '#e3f2fd', color: '#1565c0', padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{p.category}</span>
                    </td>
                    <td style={{ padding: '12px 20px', color: '#333', fontWeight: 500, whiteSpace: 'nowrap' }}>
                      {p.salePrice ? (
                        <span>
                          <del style={{ color: '#aaa', marginRight: 6, fontWeight: 400 }}>{fmt(p.price)}</del>
                          <span style={{ color: '#e53935' }}>{fmt(p.salePrice)}</span>
                        </span>
                      ) : fmt(p.price)}
                    </td>
                    <td style={{ padding: '12px 20px' }}>
                      <span style={{
                        background: p.status === 'in-stock' ? '#e8f5e9' : '#fce4ec',
                        color: p.status === 'in-stock' ? '#2e7d32' : '#c62828',
                        padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500,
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
