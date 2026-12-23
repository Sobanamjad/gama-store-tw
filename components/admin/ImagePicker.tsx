'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

interface Props {
  value: string;
  onChange: (path: string) => void;
  label?: string;
  required?: boolean;
}

export default function ImagePicker({ value, onChange, label = 'Image', required = false }: Props) {
  const [open, setOpen] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);

  const fetchImages = async () => {
    if (images.length > 0) return; // already loaded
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
    setOpen(true);
  };

  const handleSelect = (path: string) => {
    onChange(path);
    setOpen(false);
  };

  // Close on outside click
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

  const filtered = images.filter(img =>
    img.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ marginBottom: 0 }}>
      <label style={{ display: 'block', fontSize: 13, color: '#555', marginBottom: 6, fontWeight: 500 }}>
        {label} {required && <span style={{ color: '#e53935' }}>*</span>}
      </label>

      {/* Preview + Choose button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 72, height: 72, border: '1px solid #ddd', borderRadius: 8,
          overflow: 'hidden', background: '#f9f9f9', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {value ? (
            <img src={value} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span style={{ fontSize: 24, color: '#ccc' }}>🖼️</span>
          )}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: '#888', marginBottom: 6, wordBreak: 'break-all' }}>
            {value || <em style={{ color: '#bbb' }}>No image selected</em>}
          </div>
          <button
            type="button"
            onClick={openPicker}
            style={{
              padding: '7px 16px', background: '#086abd', color: '#fff',
              border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            {value ? '🔄 Change Image' : '📁 Choose Image'}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              style={{
                marginLeft: 8, padding: '7px 12px', background: '#f5f5f5',
                color: '#666', border: 'none', borderRadius: 6, fontSize: 13, cursor: 'pointer',
              }}
            >
              ✕ Clear
            </button>
          )}
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 2000, padding: 16,
        }}>
          <div ref={modalRef} style={{
            background: '#fff', borderRadius: 12, width: '100%', maxWidth: 760,
            maxHeight: '88vh', display: 'flex', flexDirection: 'column',
            boxShadow: '0 8px 40px rgba(0,0,0,0.2)',
          }}>
            {/* Header */}
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Choose Image</h3>
              <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#999' }}>✕</button>
            </div>

            {/* Search */}
            <div style={{ padding: '12px 20px', borderBottom: '1px solid #f0f0f0' }}>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search images..."
                autoFocus
                style={{
                  width: '100%', padding: '8px 12px', border: '1px solid #ddd',
                  borderRadius: 6, fontSize: 13, boxSizing: 'border-box',
                }}
              />
              <div style={{ fontSize: 12, color: '#aaa', marginTop: 6 }}>
                {filtered.length} images
              </div>
            </div>

            {/* Grid */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
              {loading ? (
                <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>Loading images...</div>
              ) : filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>No images found.</div>
              ) : (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                  gap: 10,
                }}>
                  {filtered.map((img) => {
                    const isSelected = img === value;
                    const name = img.split('/').pop() || img;
                    return (
                      <div
                        key={img}
                        onClick={() => handleSelect(img)}
                        style={{
                          cursor: 'pointer',
                          border: isSelected ? '2px solid #086abd' : '2px solid transparent',
                          borderRadius: 8,
                          overflow: 'hidden',
                          background: '#f9f9f9',
                          transition: 'all 0.15s',
                          boxShadow: isSelected ? '0 0 0 2px #086abd33' : 'none',
                        }}
                        title={name}
                      >
                        <div style={{ position: 'relative', paddingBottom: '100%', background: '#f0f0f0' }}>
                          <img
                            src={img}
                            alt={name}
                            style={{
                              position: 'absolute', inset: 0,
                              width: '100%', height: '100%',
                              objectFit: 'cover',
                            }}
                          />
                          {isSelected && (
                            <div style={{
                              position: 'absolute', top: 4, right: 4,
                              background: '#086abd', color: '#fff',
                              borderRadius: '50%', width: 20, height: 20,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: 12, fontWeight: 700,
                            }}>✓</div>
                          )}
                        </div>
                        <div style={{
                          padding: '4px 6px', fontSize: 10, color: '#666',
                          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        }}>
                          {name}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div style={{ padding: '12px 20px', borderTop: '1px solid #eee', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button onClick={() => setOpen(false)}
                style={{ padding: '8px 20px', background: '#f5f5f5', color: '#333', border: 'none', borderRadius: 6, fontSize: 14, cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
