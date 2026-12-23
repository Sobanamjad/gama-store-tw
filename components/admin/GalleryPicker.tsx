'use client';
import { useState, useEffect, useRef } from 'react';
import { IconImage, IconSearch } from './Icons';

interface Props {
  value: string[];
  onChange: (paths: string[]) => void;
}

export default function GalleryPicker({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);
  const fileRef  = useRef<HTMLInputElement>(null);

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
    setSelected([...value]);
    setSearch('');
    setUploadError('');
    setOpen(true);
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
      setImages(prev => [...prev, data.path].sort());
      setSelected(prev => [...prev, data.path]);
    } catch {
      setUploadError('Network error');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const toggleImage = (img: string) => {
    setSelected(prev =>
      prev.includes(img) ? prev.filter(i => i !== img) : [...prev, img]
    );
  };

  const handleConfirm = () => {
    onChange(selected);
    setOpen(false);
  };

  const removeImage = (img: string) => {
    onChange(value.filter(i => i !== img));
  };

  const moveUp = (idx: number) => {
    if (idx === 0) return;
    const next = [...value];
    [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
    onChange(next);
  };

  const moveDown = (idx: number) => {
    if (idx === value.length - 1) return;
    const next = [...value];
    [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
    onChange(next);
  };

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const filtered = images.filter(img => img.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <label style={{ display: 'block', fontSize: 13, color: '#555', marginBottom: 6, fontWeight: 500 }}>
        Gallery Images <span style={{ color: '#888', fontWeight: 400 }}>({value.length} selected)</span>
      </label>

      {/* Selected images list */}
      {value.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          {value.map((img, idx) => (
            <div key={img} style={{
              position: 'relative', border: '1px solid #ddd', borderRadius: 6,
              overflow: 'hidden', background: '#f9f9f9',
            }}>
              <img src={img} alt="" style={{ width: 72, height: 72, objectFit: 'cover', display: 'block' }} />
              {/* Controls */}
              <div style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(0,0,0,0.6)', padding: '2px 4px' }}>
                <button type="button" onClick={() => moveUp(idx)} disabled={idx === 0}
                  style={{ background: 'none', border: 'none', color: idx === 0 ? '#666' : '#fff', cursor: idx === 0 ? 'default' : 'pointer', fontSize: 12, padding: '0 2px' }}>◀</button>
                <button type="button" onClick={() => removeImage(img)}
                  style={{ background: 'none', border: 'none', color: '#ff5252', cursor: 'pointer', fontSize: 13, padding: '0 2px' }}>✕</button>
                <button type="button" onClick={() => moveDown(idx)} disabled={idx === value.length - 1}
                  style={{ background: 'none', border: 'none', color: idx === value.length - 1 ? '#666' : '#fff', cursor: idx === value.length - 1 ? 'default' : 'pointer', fontSize: 12, padding: '0 2px' }}>▶</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button type="button" onClick={openPicker}
        style={{ padding: '7px 16px', background: '#086abd', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>
        📁 {value.length > 0 ? 'Edit Gallery' : 'Add Gallery Images'}
      </button>

      {/* Modal */}
      {open && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: 16 }}>
          <div ref={modalRef} style={{ background: '#fff', borderRadius: 12, width: '100%', maxWidth: 760, maxHeight: '88vh', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>
                Select Gallery Images
                <span style={{ marginLeft: 8, fontSize: 13, color: '#086abd', fontWeight: 500 }}>{selected.length} selected</span>
              </h3>
              <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#999' }}>✕</button>
            </div>

            {/* Search + Upload */}
            <div style={{ padding: '12px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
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
              <div>
                <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" style={{ display: 'none' }} onChange={handleUpload} />
                <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', background: uploading ? '#90a4ae' : '#2e7d32', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, cursor: uploading ? 'not-allowed' : 'pointer', fontWeight: 500, whiteSpace: 'nowrap' }}>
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
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 10 }}>
                  {filtered.map(img => {
                    const isSelected = selected.includes(img);
                    const name = img.split('/').pop() || img;
                    return (
                      <div key={img} onClick={() => toggleImage(img)} title={name}
                        style={{ cursor: 'pointer', border: isSelected ? '2px solid #086abd' : '2px solid transparent', borderRadius: 8, overflow: 'hidden', background: '#f9f9f9', boxShadow: isSelected ? '0 0 0 2px #086abd33' : 'none' }}>
                        <div style={{ position: 'relative', paddingBottom: '100%', background: '#f0f0f0' }}>
                          <img src={img} alt={name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                          {isSelected && (
                            <div style={{ position: 'absolute', top: 4, right: 4, background: '#086abd', color: '#fff', borderRadius: '50%', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>✓</div>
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
            <div style={{ padding: '12px 20px', borderTop: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button type="button" onClick={() => setSelected([])}
                style={{ padding: '8px 16px', background: '#f5f5f5', color: '#666', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer' }}>
                Clear All
              </button>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" onClick={() => setOpen(false)}
                  style={{ padding: '8px 20px', background: '#f5f5f5', color: '#333', border: 'none', borderRadius: 6, fontSize: 14, cursor: 'pointer' }}>
                  Cancel
                </button>
                <button type="button" onClick={handleConfirm}
                  style={{ padding: '8px 24px', background: '#086abd', color: '#fff', border: 'none', borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
                  Confirm ({selected.length})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
