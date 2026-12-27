import { useEffect, useState } from 'react';

export default function Clock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' }));
    f(); const id = setInterval(f, 30000); return () => clearInterval(id);
  }, []);
  return <span>Minna, Nigeria{t && `, ${t}`}</span>;
}
