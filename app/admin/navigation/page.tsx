'use client';

import { useState, useEffect, useCallback } from 'react';
import { signOut } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { IconLogout, IconUser, IconPlus, IconEdit, IconTrash, IconArrowLeft } from '@/components/admin/Icons';

interface NavItem {
  id: string;
  label: string;
  href: string | null;
  parentId: string | null;
  order: number;
  children: NavItem[];
}

interface FlatNavItem {
  id: string;
  label: string;
  href: string | null;
  parentId: string | null;
  order: number;
}

function buildTree(flat: FlatNavItem[]): NavItem[] {
  const map = new Map<string, NavItem>();
  for (const item of flat) {
    map.set(item.id, { ...item, children: [] });
  }
  const roots: NavItem[] = [];
  for (const item of flat) {
    const node = map.get(item.id)!;
    if (item.parentId && map.has(item.parentId)) {
      map.get(item.parentId)!.children.push(node);
    } else {
      roots.push(node);
    }
  }
  return roots;
}

/** Returns full label path like "GAMA方案 > GAMA 隔熱紙方案" */
function getItemPath(item: FlatNavItem, all: FlatNavItem[]): string {
  const parts: string[] = [item.label];
  let current = item;
  while (current.parentId) {
    const parent = all.find((i) => i.id === current.parentId);
    if (!parent) break;
    parts.unshift(parent.label);
    current = parent;
  }
  return parts.join(' > ');
}

function TreeRow({
  item,
  level,
  allFlat,
  onEdit,
  onDelete,
}: {
  item: NavItem;
  level: number;
  allFlat: FlatNavItem[];
  onEdit: (item: NavItem) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '10px 16px',
          background: level % 2 === 0 ? '#fff' : '#f9f9f9',
          borderBottom: '1px solid #eee',
          gap: 8,
        }}
      >
        {/* Drag handle visual */}
        <span style={{ color: '#ccc', cursor: 'grab', fontSize: 16, marginRight: 4 }}>⠿</span>
        {/* Indentation */}
        <span style={{ width: level * 24, flexShrink: 0 }} />
        {/* Level indicator */}
        {level > 0 && (
          <span style={{ color: '#ccc', marginRight: 4, fontSize: 12 }}>{'└'}</span>
        )}
        <span style={{ flex: 1, fontWeight: level === 0 ? 600 : 400, color: '#1a1a1a' }}>
          {item.label}
        </span>
        <span style={{ color: '#888', fontSize: 13, marginRight: 16, maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {item.href || <em style={{ color: '#bbb' }}>no URL</em>}
        </span>
        <span style={{ color: '#aaa', fontSize: 12, marginRight: 16, minWidth: 56 }}>
          order: {item.order}
        </span>
        <button
          onClick={() => onEdit(item)}
          style={{ display:'flex', alignItems:'center', gap:4, padding: '4px 12px', background: '#086abd', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer', marginRight: 6 }}
        >
          <IconEdit size={12}/> Edit
        </button>
        <button
          onClick={() => onDelete(item.id)}
          style={{ display:'flex', alignItems:'center', gap:4, padding: '4px 12px', background: '#f44336', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer' }}
        >
          <IconTrash size={12}/> Delete
        </button>
      </div>
      {item.children.map((child) => (
        <TreeRow key={child.id} item={child} level={level + 1} allFlat={allFlat} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </>
  );
}

interface FormState {
  id?: string;
  label: string;
  href: string;
  parentId: string;
  /** id of the sibling after which to place, or '' for first */
  afterSiblingId: string;
}

export default function NavigationAdminPage() {
  const [flatItems, setFlatItems] = useState<FlatNavItem[]>([]);
  const [treeItems, setTreeItems] = useState<NavItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<FormState>({ label: '', href: '', parentId: '', afterSiblingId: '' });
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<{ name?: string | null; email?: string | null } | null>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/navigation');
      const data: FlatNavItem[] = await res.json();
      const sorted = [...data].sort((a, b) => a.order - b.order);
      setFlatItems(sorted);
      setTreeItems(buildTree(sorted));
    } catch {
      /* ignore */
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
    fetch('/api/admin/navigation')
      .then((res) => res.json())
      .then((data: FlatNavItem[]) => {
        const sorted = [...data].sort((a, b) => a.order - b.order);
        setFlatItems(sorted);
        setTreeItems(buildTree(sorted));
      })
      .catch(() => { /* ignore */ })
      .finally(() => setLoading(false));
  }, []);

  const openAdd = () => {
    setForm({ label: '', href: '', parentId: '', afterSiblingId: '' });
    setShowModal(true);
  };

  const openEdit = (item: NavItem) => {
    // Find position among siblings
    const siblings = flatItems.filter((i) => i.parentId === item.parentId && i.id !== item.id);
    siblings.sort((a, b) => a.order - b.order);
    const myIdx = siblings.findIndex((s) => s.order >= item.order);
    const afterSiblingId = myIdx > 0 ? siblings[myIdx - 1].id : '';
    setForm({
      id: item.id,
      label: item.label,
      href: item.href ?? '',
      parentId: item.parentId ?? '',
      afterSiblingId,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this item and all its children?')) return;
    await fetch(`/api/admin/navigation?id=${id}`, { method: 'DELETE' });
    fetchItems();
  };

  const computeOrder = (parentId: string, afterSiblingId: string): number => {
    const siblings = flatItems
      .filter((i) => i.parentId === (parentId || null))
      .sort((a, b) => a.order - b.order);

    if (siblings.length === 0) return 0;
    if (!afterSiblingId) {
      // First position: order = first sibling's order - 1 (or 0 if first sibling is 0 → use -1 → normalize to 0 when only one)
      return (siblings[0]?.order ?? 0) - 1;
    }
    const idx = siblings.findIndex((s) => s.id === afterSiblingId);
    if (idx === -1) return siblings[siblings.length - 1].order + 1;
    // Place between current and next
    const current = siblings[idx].order;
    const next = siblings[idx + 1]?.order;
    if (next === undefined) return current + 1;
    return current + Math.floor((next - current) / 2) || current + 1;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const order = computeOrder(form.parentId, form.afterSiblingId);
    const payload = {
      id: form.id,
      label: form.label,
      href: form.href || null,
      parentId: form.parentId || null,
      order,
    };

    try {
      const method = form.id ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/navigation', {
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

  // Siblings for the position dropdown, based on selected parent
  const siblings = flatItems
    .filter((i) => i.parentId === (form.parentId || null) && i.id !== form.id)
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
          <span style={{ color: '#999', fontSize: 13 }}>Admin Panel › Navigation</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 14, color: '#444' }}><IconUser size={14}/> {user?.name ?? user?.email}</span>
          <button onClick={() => signOut({ callbackUrl: '/admin/login' })}
            style={{ display:'flex', alignItems:'center', gap:6, padding: '7px 16px', background: '#f44336', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>
            <IconLogout size={14}/> Logout
          </button>
        </div>
      </nav>

      <div style={{ padding: 32, maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1a1a1a', margin: 0 }}>Navigation Management</h1>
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

        <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          {treeItems.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#999' }}>
              No navigation items yet. Click &quot;Add Item&quot; to create one.
            </div>
          ) : (
            treeItems.map((item) => (
              <TreeRow
                key={item.id}
                item={item}
                level={0}
                allFlat={flatItems}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: 32, width: '100%', maxWidth: 520, maxHeight: '90vh', overflowY: 'auto' }}>
            <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 20, margin: '0 0 20px' }}>
              {form.id ? 'Edit Navigation Item' : 'Add Navigation Item'}
            </h2>
            <form onSubmit={handleSubmit}>
              {/* Label */}
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Label *</label>
                <input
                  value={form.label}
                  onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
                  required
                  style={inputStyle}
                  placeholder="e.g. GAMA 商城"
                />
              </div>

              {/* URL */}
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>URL (optional)</label>
                <input
                  value={form.href}
                  onChange={(e) => setForm((f) => ({ ...f, href: e.target.value }))}
                  style={inputStyle}
                  placeholder="/page or https://..."
                />
              </div>

              {/* Parent */}
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Parent</label>
                <select
                  value={form.parentId}
                  onChange={(e) => setForm((f) => ({ ...f, parentId: e.target.value, afterSiblingId: '' }))}
                  style={inputStyle}
                >
                  <option value="">— Top level —</option>
                  {flatItems
                    .filter((i) => i.id !== form.id)
                    .map((i) => (
                      <option key={i.id} value={i.id}>
                        {getItemPath(i, flatItems)}
                      </option>
                    ))}
                </select>
              </div>

              {/* Position */}
              <div style={{ marginBottom: 24 }}>
                <label style={labelStyle}>Position</label>
                <select
                  value={form.afterSiblingId}
                  onChange={(e) => setForm((f) => ({ ...f, afterSiblingId: e.target.value }))}
                  style={inputStyle}
                >
                  <option value="">— First position —</option>
                  {siblings.map((s) => (
                    <option key={s.id} value={s.id}>
                      After: {s.label}
                    </option>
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
