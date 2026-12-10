'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div id="site-preloader">
      <div className="preloader-content">
        <img src="/assets/images/preloader1.gif" alt="" />
      </div>
    </div>
  );
}
