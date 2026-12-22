'use client';

import { useState, useEffect } from 'react';
import { signOut } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';

interface NavigationItem {
  id: string;
  label: string;
  href: string | null;
  parentId: string | null;
  order: number;
  createdAt: string;
  updatedAt: string;
  children?: NavigationItem[];
}

export default function NavigationAdminPage() {
  const [items, setItems] = useState<NavigationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<NavigationItem | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState<{ name?: string | null; email?: string | null } | null>(null);

  useEffect(() => {
    fetchUser();
    fetchItems();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await fetch('/api/auth/session');
      const data = await res.json();
      setUser(data.user);
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/admin/navigation');
      const data = await res.json();
      // Build tree structure
      const itemMap = new Map<string, NavigationItem>(
        data.map((item: NavigationItem) => [item.id, { ...item, children: [] }])
      );
      const rootItems: NavigationItem[] = [];

      for (const item of data) {
        const navItem = itemMap.get(item.id)!;
        if (item.parentId) {
          const parent = itemMap.get(item.parentId);
          if (parent) {
            parent.children = parent.children || [];
            parent.children.push(navItem);
          }
        } else {
          rootItems.push(navItem);
        }
      }

      setItems(rootItems);
    } catch (error) {
      console.error('Error fetching navigation:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (item: Partial<NavigationItem>) => {
    try {
      const url = item.id ? '/api/admin/navigation' : '/api/admin/navigation';
      const method = item.id ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
      });

      if (res.ok) {
        setShowModal(false);
        setEditingItem(null);
        fetchItems();
      }
    } catch (error) {
      console.error('Error saving item:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      const res = await fetch(`/api/admin/navigation?id=${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        fetchItems();
      }
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const renderTree = (item: NavigationItem, level = 0) => (
    <div key={item.id} style={{ marginLeft: level * 20 }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px',
        background: '#fff',
        borderBottom: '1px solid #eee',
      }}>
        <span style={{ flex: 1 }}>{item.label}</span>
        <span style={{ color: '#666', marginRight: 20 }}>{item.href || '-'}</span>
        <button
          onClick={() => { setEditingItem(item); setShowModal(true); }}
          style={{ padding: '5px 10px', marginRight: 5, cursor: 'pointer' }}
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete(item.id)}
          style={{ padding: '5px 10px', background: '#f44336', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          Delete
        </button>
      </div>
      {item.children && item.children.map((child) => renderTree(child, level + 1))}
    </div>
  );

  if (loading) return <div>Loading...</div>;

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
          <span style={{ color: '#999', fontSize: '13px' }}>Admin Panel - Navigation</span>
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#1a1a1a', margin: 0 }}>
            Navigation Management
          </h1>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link
              href="/admin/dashboard"
              style={{
                padding: '10px 20px',
                background: '#37474f',
                color: '#fff',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Back to Dashboard
            </Link>
            <button
              onClick={() => { setEditingItem(null); setShowModal(true); }}
              style={{
                padding: '10px 20px',
                background: '#086abd',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Add New Item
            </button>
          </div>
        </div>

        <div style={{
          background: '#fff',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          overflow: 'hidden',
        }}>
          {items.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: '#999' }}>
              No navigation items found. Click "Add New Item" to create one.
            </div>
          ) : (
            items.map((item) => renderTree(item))
          )}
        </div>
      </div>

      {showModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            background: '#fff',
            borderRadius: '12px',
            padding: '32px',
            width: '100%',
            maxWidth: '500px',
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>
              {editingItem ? 'Edit Navigation Item' : 'Add Navigation Item'}
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                handleSave({
                  id: editingItem?.id,
                  label: formData.get('label') as string,
                  href: formData.get('href') as string || null,
                  parentId: formData.get('parentId') as string || null,
                  order: parseInt(formData.get('order') as string) || 0,
                });
              }}
            >
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', color: '#555', marginBottom: '6px', fontWeight: '500' }}>
                  Label
                </label>
                <input
                  name="label"
                  defaultValue={editingItem?.label || ''}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', color: '#555', marginBottom: '6px', fontWeight: '500' }}>
                  Href (URL)
                </label>
                <input
                  name="href"
                  defaultValue={editingItem?.href || ''}
                  placeholder="https://example.com or /page"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', color: '#555', marginBottom: '6px', fontWeight: '500' }}>
                  Parent ID (leave empty for top-level)
                </label>
                <input
                  name="parentId"
                  defaultValue={editingItem?.parentId || ''}
                  placeholder="parent-item-id"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '13px', color: '#555', marginBottom: '6px', fontWeight: '500' }}>
                  Order
                </label>
                <input
                  name="order"
                  type="number"
                  defaultValue={editingItem?.order || 0}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => { setShowModal(false); setEditingItem(null); }}
                  style={{
                    padding: '10px 20px',
                    background: '#f5f5f5',
                    color: '#333',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '10px 20px',
                    background: '#086abd',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
