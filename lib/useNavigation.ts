'use client';

import { useState, useEffect } from 'react';

export interface NavTreeItem {
  id: string;
  label: string;
  href: string | null;
  parentId: string | null;
  order: number;
  children: NavTreeItem[];
}

export function useNavigation() {
  const [navItems, setNavItems] = useState<NavTreeItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/nav')
      .then((r) => r.json())
      .then((data: NavTreeItem[]) => setNavItems(data))
      .catch(() => setNavItems([]))
      .finally(() => setLoading(false));
  }, []);

  return { navItems, loading };
}
