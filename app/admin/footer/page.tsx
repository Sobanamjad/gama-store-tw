'use client';

import { useState, useEffect, useCallback } from 'react';
import { signOut } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { IconLogout, IconUser, IconPlus, IconEdit, IconTrash, IconArrowLeft } from '@/components/admin/Icons';

interface FooterItem {
  id: string;
  label: string;
  href: string | null;
  column: number;
  order: number;
}

interface FormState {
  id?: string;
  label: string;
  href: string;
  column: number;
  afterSiblingId: string;
}

const COLUMNS = [1, 2, 3, 4] as const;

// Original site's footer menu — one-click addable presets
const FOOTER_MENU_PRESETS = [
  { label: 'GAMA 官網首頁', href: 'https://www.gama.tw/' },
  { label: 'GAMA 商城', href: '/' },
  { label: 'GAMA方案', href: null },
  { label: 'GAMA 汽車/機車百貨', href: null },
  { label: 'GAMA 會員', href: null },
  { label: '購物車', href: '/cart' },
  { label: '購物需知', href: null },
] as const;

export default function FooterAdminPage() {
  const [items, setItems] = useState<FooterItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<FormState>({ label: '', href: '', column: 1, afterSiblingId: '' });
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<{ name?: string | null; email?: string | null } | null>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/footer');
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch('/api/auth/session')
      .then((r) => r.json())
      .then((d) => setUser(d.user))
      .catch(() => null);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    fetch('/api/admin/footer')
      .then((res) => res.json())
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const openAdd = () => {
    setForm({ label: '', href: '', column: 1, afterSiblingId: '' });
    setShowModal(true);
  };

  const openEdit = (item: FooterItem) => {
    const siblings = items.filter((i) => i.column === item.column && i.id !== item.id).sort((a, b) => a.order - b.order);
    const myIdx = siblings.findIndex((s) => s.order >= item.order);
    const afterSiblingId = myIdx > 0 ? siblings[myIdx - 1].id : '';
    setForm({
      id: item.id,
      label: item.label,
      href: item.href ?? '',
      column: item.column,
      afterSiblingId,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this footer item?')) return;
    await fetch(`/api/admin/footer?id=${id}`, { method: 'DELETE' });
    fetchItems();
  };

  const existingLabels = new Set(items.map((i) => i.label));

  const saveItem = async (payload: {
    id?: string;
    label: string;
    href: string | null;
    column: number;
    order: number;
  }) => {
    const res = await fetch('/api/admin/footer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) await fetchItems();
  };

  const handlePresetAdd = async (preset: { label: string; href: string | null }) => {
    const siblings = items.filter((i) => i.column === 1).sort((a, b) => a.order - b.order);
    const order = siblings.length === 0 ? 0 : siblings[siblings.length - 1].order + 1;
    await saveItem({ label: preset.label, href: preset.href, column: 1, order });
  };

  const handlePresetAddAll = async () => {
    let order = items.filter((i) => i.column === 1).reduce((m, i) => Math.max(m, i.order), -1) + 1;
    const step = 10;
    const added = new Set(existingLabels);
    for (const preset of FOOTER_MENU_PRESETS) {
      if (added.has(preset.label)) continue;
      await saveItem({ label: preset.label, href: preset.href, column: 1, order });
      added.add(preset.label);
      order += step;
    }
  };

  const computeOrder = (column: number, afterSiblingId: string): number => {
    const siblings = items.filter((i) => i.column === column).sort((a, b) => a.order - b.order);
    if (siblings.length === 0) return 0;
    if (!afterSiblingId) return (siblings[0]?.order ?? 0) - 1;
    const idx = siblings.findIndex((s) => s.id === afterSiblingId);
    if (idx === -1) return siblings[siblings.length - 1].order + 1;
    const current = siblings[idx].order;
    const next = siblings[idx + 1]?.order;
    if (next === undefined) return current + 1;
    return current + Math.floor((next - current) / 2) || current + 1;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const order = computeOrder(form.column, form.afterSiblingId);
    const payload = {
      id: form.id,
      label: form.label,
      href: form.href || null,
      column: form.column,
      order,
    };

    try {
      const method = form.id ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/footer', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setShowModal(false);
        fetchItems();
      }
    } finally {
      setSaving(false);
    }
  };

  const columnSiblings = items
    .filter((i) => i.column === form.column && i.id !== form.id)
    .sort((a, b) => a.order - b.order);

  if (loading) return <div style={{ padding: 32 }}>Loading…</div>;

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f8', fontFamily: 'sans-serif' }}>
      {/* Top Nav */}
      <nav style={{
        background: '#fff', borderBottom: '1px solid #e8ecf0', padding: '0 32px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Image src="/assets/images/gama-logo110-1.png" alt="GAMA" width={90} height={37} />
          <span style={{ color: '#999', fontSize: 13 }}>Admin Panel › Footer</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#444' }}>
            <IconUser size={14} /><span>{user?.name ?? user?.email}</span>
          </div>
          <button onClick={() => signOut({ callbackUrl: '/admin/login' })}
            style={{ display:'flex', alignItems:'center', gap:6, padding: '7px 16px', background: '#f44336', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>
            <IconLogout size={14} /> Logout
          </button>
        </div>
      </nav>

      <div style={{ padding: 32, maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1a1a1a', margin: 0 }}>Footer Management</h1>
          <div style={{ display: 'flex', gap: 12 }}>
            <Link href="/admin/dashboard"
              style={{ display:'flex', alignItems:'center', gap:6, padding: '10px 20px', background: '#37474f', color: '#fff', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
              <IconArrowLeft size={14}/> Dashboard
            </Link>
            <button onClick={openAdd}
              style={{ display:'flex', alignItems:'center', gap:6, padding: '10px 20px', background: '#086abd', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
              <IconPlus size={14}/> Add Item
            </button>
          </div>
        </div>

        {/* Quick add — original footer menu presets */}
        <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: '16px 20px', marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontWeight: 600, fontSize: 14, color: '#444' }}>
              Quick add — original footer menu
              <span style={{ marginLeft: 8, fontWeight: 400, color: '#aaa', fontSize: 12 }}>
                (click to add a preset link to Menu Group 1)
              </span>
            </span>
            <button onClick={handlePresetAddAll}
              style={{ padding: '7px 16px', background: '#37474f', color: '#fff', border: 'none', borderRadius: 6, fontSize: 12, cursor: 'pointer', fontWeight: 500 }}>
              Add all missing
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {FOOTER_MENU_PRESETS.map((preset) => {
              const exists = existingLabels.has(preset.label);
              return (
                <button key={preset.label} disabled={exists} onClick={() => handlePresetAdd(preset)}
                  style={{
                    display:'flex', alignItems:'center', gap:6, padding: '7px 14px', fontSize: 13, borderRadius: 20, cursor: exists ? 'default' : 'pointer',
                    background: exists ? '#f0f0f0' : '#e3f2fd', color: exists ? '#bbb' : '#086abd',
                    border: `1px solid ${exists ? '#e0e0e0' : '#90caf9'}`, fontWeight: 500,
                  }}>
                  {exists ? '✓ ' : '+ '}{preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {COLUMNS.map((col) => {
            const colItems = items.filter((i) => i.column === col).sort((a, b) => a.order - b.order);
            return (
              <div key={col} style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
                <div style={{ padding: '12px 16px', borderBottom: '1px solid #eee', background: '#fafafa', fontWeight: 600, fontSize: 14, color: '#444' }}>
                  Menu Group {col}
                  <span style={{ marginLeft: 8, fontWeight: 400, color: '#aaa', fontSize: 12 }}>({colItems.length} items)</span>
                </div>
                {colItems.length === 0 ? (
                  <div style={{ padding: '20px 16px', color: '#bbb', fontSize: 13, textAlign: 'center' }}>Empty</div>
                ) : (
                  colItems.map((item) => (
                    <div key={item.id} style={{ display: 'flex', alignItems: 'center', padding: '10px 16px', borderBottom: '1px solid #f5f5f5', gap: 8 }}>
                      <span style={{ flex: 1, fontSize: 14, color: '#1a1a1a' }}>{item.label}</span>
                      <span style={{ fontSize: 12, color: '#aaa', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.href || '—'}
                      </span>
                      <button onClick={() => openEdit(item)}
                        style={{ display:'flex', alignItems:'center', gap:4, padding: '3px 10px', background: '#086abd', color: '#fff', border: 'none', borderRadius: 5, fontSize: 12, cursor: 'pointer', marginLeft: 4 }}>
                        <IconEdit size={11}/> Edit
                      </button>
                      <button onClick={() => handleDelete(item.id)}
                        style={{ display:'flex', alignItems:'center', gap:4, padding: '3px 10px', background: '#f44336', color: '#fff', border: 'none', borderRadius: 5, fontSize: 12, cursor: 'pointer' }}>
                        <IconTrash size={11}/> Delete
                      </button>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: 32, width: '100%', maxWidth: 480 }}>
            <h2 style={{ fontSize: 20, fontWeight: 600, margin: '0 0 20px' }}>
              {form.id ? 'Edit Footer Item' : 'Add Footer Item'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Label *</label>
                <input value={form.label} onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
                  required style={inputStyle} placeholder="e.g. 付款方式" />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>URL (optional)</label>
                <input value={form.href} onChange={(e) => setForm((f) => ({ ...f, href: e.target.value }))}
                  style={inputStyle} placeholder="/page or https://..." />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Menu Group (links render in footer menu, ordered by group then position)</label>
                <select value={form.column}
                  onChange={(e) => setForm((f) => ({ ...f, column: Number(e.target.value), afterSiblingId: '' }))}
                  style={inputStyle}>
                  {COLUMNS.map((c) => <option key={c} value={c}>Menu Group {c}</option>)}
                </select>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={labelStyle}>Position</label>
                <select value={form.afterSiblingId}
                  onChange={(e) => setForm((f) => ({ ...f, afterSiblingId: e.target.value }))}
                  style={inputStyle}>
                  <option value="">— First position —</option>
                  {columnSiblings.map((s) => (
                    <option key={s.id} value={s.id}>After: {s.label}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowModal(false)}
                  style={{ padding: '10px 20px', background: '#f5f5f5', color: '#333', border: 'none', borderRadius: 8, fontSize: 14, cursor: 'pointer' }}>
                  Cancel
                </button>
                <button type="submit" disabled={saving}
                  style={{ padding: '10px 20px', background: '#086abd', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, cursor: 'pointer', opacity: saving ? 0.6 : 1 }}>
                  {saving ? 'Saving…' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 13, color: '#555', marginBottom: 6, fontWeight: 500,
};

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', border: '1px solid #ddd',
  borderRadius: 8, fontSize: 14, boxSizing: 'border-box',
};
