import Image from 'next/image';
import LoginForm from './LoginForm';

export default function AdminLoginPage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#f4f6f8',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        padding: '48px 40px',
        width: '100%',
        maxWidth: '420px',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Image
            src="/assets/images/gama-logo110-1.png"
            alt="GAMA"
            width={110}
            height={45}
            style={{ margin: '0 auto' }}
          />
          <p style={{ color: '#666', fontSize: '14px', marginTop: '8px' }}>Admin Panel</p>
        </div>
        <h1 style={{ fontSize: '22px', fontWeight: '600', marginBottom: '24px', color: '#1a1a1a' }}>
          Sign In
        </h1>
        <LoginForm />
      </div>
    </div>
  );
}
