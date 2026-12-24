'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCustomer } from '@/lib/customerContext';

interface OrderItem { id: string; name: string; price: number; quantity: number; image: string; }
interface Order { id: string; total: number; status: string; createdAt: string; items: OrderItem[]; }

const fmt = (n: number) => 'NT$' + n.toLocaleString();
const statusLabel: Record<string, string> = {
  pending: '待處理', confirmed: '已確認', shipped: '已出貨', completed: '已完成', cancelled: '已取消',
};

export default function AccountPage() {
  const router = useRouter();
  const { customer, loading, logout } = useCustomer();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    if (!loading && !customer) router.push('/login');
  }, [customer, loading, router]);

  useEffect(() => {
    if (!customer) return;
    let cancelled = false;
    fetch('/api/orders')
      .then(r => r.json())
      .then(data => { if (!cancelled) setOrders(Array.isArray(data) ? data : []); })
      .catch(() => { if (!cancelled) setOrders([]); })
      .finally(() => { if (!cancelled) setOrdersLoading(false); });
    return () => { cancelled = true; };
  }, [customer]);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (loading) return <><Header /><div style={{ padding: 60, textAlign: 'center' }}>Loading...</div><Footer /></>;
  if (!customer) return null;

  return (
    <>
      <Header />
      <div id="page" className="site">
        <div id="content" className="site-content">
          <div className="container">
            <section className="wrap-detail-page">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <h1 className="page-title entry-title" style={{ margin: 0 }}>我的帳號</h1>
                  <p style={{ color: '#666', fontSize: 14, margin: '4px 0 0' }}>歡迎，{customer.name}！</p>
                </div>
                <button onClick={handleLogout}
                  style={{ padding: '8px 20px', background: '#f44336', color: '#fff', border: 'none', borderRadius: 4, fontSize: 14, cursor: 'pointer', fontWeight: 500 }}>
                  登出
                </button>
              </div>

              {/* Account info */}
              <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 8, padding: 20, marginBottom: 32 }}>
                <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>帳號資料</h3>
                <p style={{ margin: '4px 0', fontSize: 14, color: '#555' }}>姓名：<strong>{customer.name}</strong></p>
                <p style={{ margin: '4px 0', fontSize: 14, color: '#555' }}>Email：<strong>{customer.email}</strong></p>
              </div>

              {/* Orders */}
              <h2 style={{ fontSize: 18, marginBottom: 16 }}>訂單記錄</h2>
              {ordersLoading ? (
                <p style={{ color: '#888' }}>載入中...</p>
              ) : orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: '#888' }}>
                  <p>尚無訂單記錄</p>
                  <Link href="/" className="button" style={{ padding: '10px 24px', background: '#086abd', color: '#fff', borderRadius: 4, textDecoration: 'none', fontSize: 14 }}>
                    開始購物
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {orders.map(order => (
                    <div key={order.id} style={{ background: '#fff', border: '1px solid #eee', borderRadius: 8, overflow: 'hidden' }}>
                      <div style={{ background: '#fafafa', padding: '12px 16px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                        <div style={{ fontSize: 13, color: '#666' }}>
                          訂單 <strong style={{ color: '#333' }}>#{order.id.slice(-8).toUpperCase()}</strong>
                          <span style={{ marginLeft: 12 }}>{new Date(order.createdAt).toLocaleDateString('zh-TW')}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{ background: order.status === 'completed' ? '#e8f5e9' : '#fff3e0', color: order.status === 'completed' ? '#2e7d32' : '#e65100', padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500 }}>
                            {statusLabel[order.status] || order.status}
                          </span>
                          <strong style={{ fontSize: 15, color: '#EB5A3E' }}>{fmt(order.total)}</strong>
                        </div>
                      </div>
                      <div style={{ padding: '12px 16px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {order.items.map(item => (
                          <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#555' }}>
                            <img src={item.image} alt={item.name} style={{ width: 36, height: 36, objectFit: 'cover', borderRadius: 4, border: '1px solid #eee' }} />
                            <span>{item.name.length > 25 ? item.name.slice(0, 25) + '…' : item.name} × {item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
