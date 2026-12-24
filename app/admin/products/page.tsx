'use client';
import { useState, useEffect, useCallback } from 'react';
import { signOut } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import ImagePicker from '@/components/admin/ImagePicker';
import GalleryPicker from '@/components/admin/GalleryPicker';
import { IconLogout, IconUser, IconPlus, IconEdit, IconTrash, IconArrowLeft, IconInfo } from '@/components/admin/Icons';

interface Product {
  id: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  salePrice: number | null;
  priceMax: number | null;
  status: string;
  category: string;
  galleryImages: string[];
  descriptionHtml: string;
  featured: boolean;
}

type FormData = Omit<Product, 'id'> & { id?: string; galleryImagesRaw: string };

const EMPTY_FORM: FormData = {
  name: '', slug: '', image: '', price: 0, salePrice: null, priceMax: null,
  status: 'in-stock', category: '', galleryImages: [], galleryImagesRaw: '', descriptionHtml: '',
  featured: false,
};

const CATEGORIES = ['隔熱紙', '玻璃外貼膜', '車漆保護膜', '美容', '配件', '救援電池', '機車電池'];
const fmt = (n: number) => 'NT$' + n.toLocaleString();

function slugify(str: string) {
  return str.toLowerCase().trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [user, setUser] = useState<{ name?: string | null; email?: string | null } | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/products');
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch { setProducts([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    fetch('/api/auth/session').then(r => r.json()).then(d => setUser(d.user)).catch(() => null);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    fetch('/api/admin/products')
      .then(res => res.json())
      .then(data => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setError('');
    setShowModal(true);
  };

  const openEdit = (p: Product) => {
    setForm({ ...p, galleryImagesRaw: p.galleryImages.join('\n') });
    setError('');
    setShowModal(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return;
    await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' });
    fetchProducts();
  };

  const handleFeaturedToggle = async (id: string, current: boolean) => {
    await fetch(`/api/admin/products/${id}/featured`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ featured: !current }),
    });
    setProducts(prev => prev.map(p => p.id === id ? { ...p, featured: !current } : p));
  };

  const handleNameChange = (name: string) => {
    setForm(f => ({
      ...f,
      name,
      slug: f.id ? f.slug : slugify(name),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const galleryImages = form.galleryImagesRaw
      .split('\n').map(s => s.trim()).filter(Boolean);

    const payload = {
      ...form,
      price: Number(form.price),
      salePrice: form.salePrice ? Number(form.salePrice) : null,
      priceMax: form.priceMax ? Number(form.priceMax) : null,
      galleryImages,
    };

    try {
      const method = form.id ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/products', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Something went wrong');
        return;
      }
      setShowModal(false);
      fetchProducts();
    } catch {
      setError('Network error');
    } finally {
      setSaving(false);
    }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()) ||
    p.slug.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f8', fontFamily: 'sans-serif' }}>
      {/* Nav */}
      <nav style={{ background: '#fff', borderBottom: '1px solid #e8ecf0', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Image src="/assets/images/gama-logo110-1.png" alt="GAMA" width={90} height={37} />
          <span style={{ color: '#999', fontSize: 13 }}>Admin Panel › Products</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#444' }}>
            <IconUser size={15}/><span>{user?.name ?? user?.email}</span>
          </div>
          <button onClick={() => signOut({ callbackUrl: '/admin/login' })}
            style={{ display:'flex', alignItems:'center', gap:6, padding: '7px 16px', background: '#f44336', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer' }}>
            <IconLogout size={14}/> Logout
          </button>
        </div>
      </nav>

      <div style={{ padding: 32, maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1a1a1a', margin: 0 }}>Products</h1>
            <p style={{ color: '#888', fontSize: 13, margin: '4px 0 0' }}>{products.length} total products</p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <Link href="/admin/dashboard" style={{ display:'flex', alignItems:'center', gap:6, padding: '10px 20px', background: '#37474f', color: '#fff', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
              <IconArrowLeft size={14}/> Dashboard
            </Link>
            <button onClick={openCreate}
              style={{ display:'flex', alignItems:'center', gap:6, padding: '10px 20px', background: '#086abd', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
              <IconPlus size={14}/> New Product
            </button>
          </div>
        </div>

        {/* Search */}
        <div style={{ marginBottom: 20 }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, category, or slug..."
            style={{ width: '100%', padding: '10px 16px', border: '1px solid #ddd', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }}
          />
        </div>

        {/* Table */}
        <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          {loading ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#999' }}>Loading...</div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#999' }}>No products found.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ background: '#fafafa', borderBottom: '1px solid #eee' }}>
                    {['', 'Name', 'Slug', 'Category', 'Price', 'Featured', 'Status', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#666', fontWeight: 600, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p, i) => (
                    <tr key={p.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f5f5f5' : 'none' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <Image src={p.image} alt={p.name} width={48} height={48} style={{ objectFit: 'cover', borderRadius: 6, border: '1px solid #eee' }} />
                      </td>
                      <td style={{ padding: '12px 16px', maxWidth: 240 }}>
                        <a href={`/products/${p.slug}`} target="_blank" rel="noopener noreferrer"
                          style={{ color: '#1a1a1a', fontWeight: 500, fontSize: 13, textDecoration: 'none' }}>
                          {p.name.length > 45 ? p.name.slice(0, 45) + '…' : p.name}
                        </a>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <code style={{ background: '#f0f4f8', padding: '2px 8px', borderRadius: 4, fontSize: 12, color: '#086abd' }}>{p.slug}</code>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ background: '#e3f2fd', color: '#1565c0', padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{p.category}</span>
                      </td>
                      <td style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>
                        {p.salePrice ? (
                          <span>
                            <del style={{ color: '#aaa', fontSize: 12, marginRight: 4 }}>{fmt(p.price)}</del>
                            <span style={{ color: '#e53935', fontWeight: 600 }}>{fmt(p.salePrice)}</span>
                          </span>
                        ) : fmt(p.price)}
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <button
                          onClick={() => handleFeaturedToggle(p.id, p.featured)}
                          title={p.featured ? 'Remove from homepage' : 'Add to homepage'}
                          style={{
                            background: p.featured ? '#fff3e0' : '#f5f5f5',
                            color: p.featured ? '#e65100' : '#aaa',
                            border: `1px solid ${p.featured ? '#ffcc80' : '#ddd'}`,
                            borderRadius: 6,
                            padding: '4px 10px',
                            fontSize: 12,
                            cursor: 'pointer',
                            fontWeight: 600,
                            transition: 'all 0.2s',
                          }}
                        >
                          {p.featured ? '★ Featured' : '☆ Add'}
                        </button>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ background: p.status === 'in-stock' ? '#e8f5e9' : '#fce4ec', color: p.status === 'in-stock' ? '#2e7d32' : '#c62828', padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500 }}>
                          {p.status === 'in-stock' ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button onClick={() => openEdit(p)}
                            style={{ display:'flex', alignItems:'center', gap:4, padding: '5px 12px', background: '#086abd', color: '#fff', border: 'none', borderRadius: 6, fontSize: 12, cursor: 'pointer', fontWeight: 500 }}>
                            <IconEdit size={12}/> Edit
                          </button>
                          <button onClick={() => handleDelete(p.id, p.name)}
                            style={{ display:'flex', alignItems:'center', gap:4, padding: '5px 12px', background: '#f44336', color: '#fff', border: 'none', borderRadius: 6, fontSize: 12, cursor: 'pointer', fontWeight: 500 }}>
                            <IconTrash size={12}/> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: 32, width: '100%', maxWidth: 640, maxHeight: '92vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: '#1a1a1a' }}>
                {form.id ? 'Edit Product' : 'New Product'}
              </h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: '#999' }}>✕</button>
            </div>

            {error && (
              <div style={{ background: '#fff0f0', border: '1px solid #ffcdd2', color: '#c62828', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: 13 }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div style={fieldStyle}>
                <label style={labelStyle}>Product Name *</label>
                <input value={form.name} onChange={e => handleNameChange(e.target.value)} required style={inputStyle} placeholder="e.g. GAMA 新產品" />
              </div>

              {/* Slug */}
              <div style={fieldStyle}>
                <label style={labelStyle}>
                  Slug * &nbsp;
                  <span style={{ color: '#888', fontWeight: 400 }}>→ URL: /products/<strong>{form.slug || 'slug'}</strong></span>
                </label>
                <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} required style={inputStyle} placeholder="new-product" />
              </div>

              {/* Image */}
              <div style={fieldStyle}>
                <ImagePicker
                  label="Thumbnail Image"
                  value={form.image}
                  onChange={v => setForm(f => ({ ...f, image: v }))}
                  required
                />
              </div>

              {/* Gallery */}
              <div style={fieldStyle}>
                <GalleryPicker
                  value={form.galleryImages}
                  onChange={v => setForm(f => ({ ...f, galleryImages: v, galleryImagesRaw: v.join('\n') }))}
                />
              </div>

              {/* Price row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 16 }}>
                <div>
                  <label style={labelStyle}>Price (NT$) *</label>
                  <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: Number(e.target.value) }))} required min="0" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Sale Price</label>
                  <input type="number" value={form.salePrice ?? ''} onChange={e => setForm(f => ({ ...f, salePrice: e.target.value ? Number(e.target.value) : null }))} min="0" style={inputStyle} placeholder="optional" />
                </div>
                <div>
                  <label style={labelStyle}>Max Price</label>
                  <input type="number" value={form.priceMax ?? ''} onChange={e => setForm(f => ({ ...f, priceMax: e.target.value ? Number(e.target.value) : null }))} min="0" style={inputStyle} placeholder="optional" />
                </div>
              </div>

              {/* Status + Category */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                <div>
                  <label style={labelStyle}>Status *</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} style={inputStyle}>
                    <option value="in-stock">In Stock</option>
                    <option value="out-of-stock">Out of Stock</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Category *</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} required style={inputStyle}>
                    <option value="">— Select —</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div style={fieldStyle}>
                <label style={labelStyle}>Description HTML <span style={{ color: '#888', fontWeight: 400 }}>(optional)</span></label>
                <textarea
                  value={form.descriptionHtml}
                  onChange={e => setForm(f => ({ ...f, descriptionHtml: e.target.value }))}
                  style={{ ...inputStyle, height: 160, resize: 'vertical', fontFamily: 'monospace', fontSize: 12 }}
                  placeholder="<p>Product description...</p>"
                />
              </div>

              {/* Nav hint */}
              {!form.id && form.slug && (
                <div style={{ display:'flex', alignItems:'flex-start', gap:8, background: '#e8f5e9', border: '1px solid #c8e6c9', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: '#2e7d32' }}>
                  <IconInfo size={15} />
                  <span>After saving, add to Navigation: <strong>/products/{form.slug}</strong></span>
                </div>
              )}

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="button" onClick={() => setShowModal(false)}
                  style={{ padding: '10px 24px', background: '#f5f5f5', color: '#333', border: 'none', borderRadius: 8, fontSize: 14, cursor: 'pointer' }}>
                  Cancel
                </button>
                <button type="submit" disabled={saving}
                  style={{ padding: '10px 24px', background: saving ? '#90a4ae' : '#086abd', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer' }}>
                  {saving ? 'Saving…' : form.id ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const fieldStyle: React.CSSProperties = { marginBottom: 16 };
const labelStyle: React.CSSProperties = { display: 'block', fontSize: 13, color: '#555', marginBottom: 6, fontWeight: 500 };
const inputStyle: React.CSSProperties = { width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: 8, fontSize: 14, boxSizing: 'border-box', outline: 'none' };
