'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { IconImage, IconSearch } from './Icons';

interface Props {
  value: string;
  onChange: (path: string) => void;
  label?: string;
  required?: boolean;
}

export default function ImagePicker({ value, onChange, label = 'Image', required = false }: Props) {
  const [open, setOpen]       = useState(false);
  const [images, setImages]   = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch]   = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const modalRef  = useRef<HTMLDivElement>(null);
  const fileRef   = useRef<HTMLInputElement>(null);

  const fetchImages = async () => {
    if (images.length > 0) return;
    setLoading(true);
    try {
      const res = await fetch('/api/admin/images');
      const data = await res.json();
      setImages(Array.isArray(data) ? data : []);
    } catch { setImages([]); }
    finally { setLoading(false); }
  };

  const openPicker = () => {
    fetchImages();
    setSearch('');
    setUploadError('');
    setOpen(true);
  };

  const handleSelect = (path: string) => {
    onChange(path);
    setOpen(false);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) { setUploadError(data.error || 'Upload failed'); return; }
      // Add to list and select
      setImages(prev => [...prev, data.path].sort());
      onChange(data.path);
      setOpen(false);
    } catch {
      setUploadError('Network error');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const filtered = images.filter(img => img.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <label style={{ display: 'block', fontSize: 13, color: '#555', marginBottom: 6, fontWeight: 500 }}>
        {label} {required && <span style={{ color: '#e53935' }}>*</span>}
      </label>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Preview */}
        <div style={{ width: 72, height: 72, border: '1px solid #ddd', borderRadius: 8, overflow: 'hidden', background: '#f9f9f9', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {value
            ? <img src={value} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <IconImage size={28} />
          }
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: '#888', marginBottom: 6, wordBreak: 'break-all' }}>
            {value || <em style={{ color: '#bbb' }}>No image selected</em>}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" onClick={openPicker}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: '#086abd', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>
              <IconImage size={13} />
              {value ? 'Change' : 'Choose Image'}
            </button>
            {value && (
              <button type="button" onClick={() => onChange('')}
                style={{ padding: '7px 12px', background: '#f5f5f5', color: '#666', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer' }}>
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: 16 }}>
          <div ref={modalRef} style={{ background: '#fff', borderRadius: 12, width: '100%', maxWidth: 760, maxHeight: '88vh', display: 'flex', flexDirection: 'column', boxShadow: '0 8px 40px rgba(0,0,0,0.2)' }}>

            {/* Header */}
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Choose Image</h3>
              <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#999' }}>✕</button>
            </div>

            {/* Toolbar */}
            <div style={{ padding: '12px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              {/* Search */}
              <div style={{ flex: 1, minWidth: 180, position: 'relative' }}>
                <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#aaa', pointerEvents: 'none' }}>
                  <IconSearch size={13} />
                </span>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search images..."
                  autoFocus
                  style={{ width: '100%', padding: '8px 12px 8px 32px', border: '1px solid #ddd', borderRadius: 6, fontSize: 13, boxSizing: 'border-box' }}
                />
              </div>

              {/* Upload button */}
              <div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  style={{ display: 'none' }}
                  onChange={handleUpload}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', background: uploading ? '#90a4ae' : '#2e7d32', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, cursor: uploading ? 'not-allowed' : 'pointer', fontWeight: 500, whiteSpace: 'nowrap' }}
                >
                  <IconImage size={13} />
                  {uploading ? 'Uploading...' : 'Upload New'}
                </button>
              </div>

              <span style={{ fontSize: 12, color: '#aaa' }}>{filtered.length} images</span>
            </div>

            {uploadError && (
              <div style={{ margin: '8px 20px 0', padding: '8px 12px', background: '#fff0f0', border: '1px solid #ffcdd2', borderRadius: 6, color: '#c62828', fontSize: 13 }}>
                {uploadError}
              </div>
            )}

            {/* Grid */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
              {loading ? (
                <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>Loading...</div>
              ) : filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>No images found.</div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 10 }}>
                  {filtered.map((img) => {
                    const isSelected = img === value;
                    const name = img.split('/').pop() || img;
                    return (
                      <div key={img} onClick={() => handleSelect(img)} title={name}
                        style={{ cursor: 'pointer', border: isSelected ? '2px solid #086abd' : '2px solid transparent', borderRadius: 8, overflow: 'hidden', background: '#f9f9f9', boxShadow: isSelected ? '0 0 0 2px #086abd33' : 'none', transition: 'all 0.15s' }}>
                        <div style={{ position: 'relative', paddingBottom: '100%', background: '#f0f0f0' }}>
                          <img src={img} alt={name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                          {isSelected && (
                            <div style={{ position: 'absolute', top: 4, right: 4, background: '#086abd', color: '#fff', borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>✓</div>
                          )}
                        </div>
                        <div style={{ padding: '4px 6px', fontSize: 10, color: '#666', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div style={{ padding: '10px 20px', borderTop: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: '#aaa' }}>JPG, PNG, WebP, GIF — max 5MB</span>
              <button onClick={() => setOpen(false)} style={{ padding: '8px 20px', background: '#f5f5f5', color: '#333', border: 'none', borderRadius: 6, fontSize: 14, cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
