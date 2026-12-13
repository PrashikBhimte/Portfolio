import React, { useEffect, useState } from 'react';

export default function ContactEmail() {
  const [email, setEmail] = useState('prashikbhimte29@gmail.com');

  useEffect(() => {
    const base = import.meta.env.VITE_API_URL;
    if (!base) return;
    const controller = new AbortController();
    async function loadEmail() {
      try {
        const response = await fetch(base.replace(/\/$/, '') + '/api/contact', { signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        if (typeof data.email === 'string' && /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(data.email)) {
          setEmail(data.email);
        }
      } catch {
        // The existing public email remains usable while the API is unavailable.
      }
    }
    loadEmail();
    return () => controller.abort();
  }, []);

  return <a href={'mailto:' + email}>Email Prashik ↗</a>;
}

