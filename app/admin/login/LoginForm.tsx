'use client';
import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { loginAction } from './actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        width: '100%',
        padding: '12px',
        background: pending ? '#90a4ae' : '#086abd',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        fontSize: '15px',
        fontWeight: '600',
        cursor: pending ? 'not-allowed' : 'pointer',
        transition: 'background 0.2s',
      }}
    >
      {pending ? 'Signing in...' : 'Sign In'}
    </button>
  );
}

export default function LoginForm() {
  const [error, setError] = useState('');

  async function handleAction(formData: FormData) {
    setError('');
    const result = await loginAction(formData);
    if (result?.error) setError(result.error);
  }

  return (
    <form action={handleAction}>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '13px', color: '#555', marginBottom: '6px', fontWeight: '500' }}>
          Email
        </label>
        <input
          type="email"
          name="email"
          required
          placeholder="admin@gama-store.tw"
          style={{
            width: '100%',
            padding: '10px 14px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', fontSize: '13px', color: '#555', marginBottom: '6px', fontWeight: '500' }}>
          Password
        </label>
        <input
          type="password"
          name="password"
          required
          placeholder="••••••••"
          style={{
            width: '100%',
            padding: '10px 14px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {error && (
        <div style={{
          background: '#fff0f0',
          border: '1px solid #ffcdd2',
          color: '#c62828',
          padding: '10px 14px',
          borderRadius: '8px',
          fontSize: '13px',
          marginBottom: '16px',
        }}>
          {error}
        </div>
      )}

      <SubmitButton />
    </form>
  );
}
