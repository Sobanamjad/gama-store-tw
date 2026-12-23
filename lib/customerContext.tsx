'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface Customer { id: string; name: string; email: string; }

interface CustomerContextType {
  customer: Customer | null;
  loading: boolean;
  refresh: () => void;
  logout: () => Promise<void>;
}

const CustomerContext = createContext<CustomerContextType | null>(null);

export function CustomerProvider({ children }: { children: React.ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setLoading(true);
    fetch('/api/customer/me')
      .then(r => r.json())
      .then(data => setCustomer(data))
      .catch(() => setCustomer(null))
      .finally(() => setLoading(false));
  }, []);

  const logout = useCallback(async () => {
    await fetch('/api/customer/logout', { method: 'POST' });
    setCustomer(null);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return (
    <CustomerContext.Provider value={{ customer, loading, refresh, logout }}>
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomer() {
  const ctx = useContext(CustomerContext);
  if (!ctx) throw new Error('useCustomer must be used within CustomerProvider');
  return ctx;
}
