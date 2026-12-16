import { useState } from 'react';
import { Download } from 'lucide-react';

export default function OrderDownload({ endpoint, session, label }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function download() {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      // A native form POST under no-referrer can send Origin: null.
      // Use the same origin-checked JSON POST as order verification.
      const response = await fetch(endpoint, {
        method: 'POST', mode: 'same-origin', redirect: 'error', cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: session }),
      });
      if (!response.ok) {
        const data = await response.json();
        if (typeof data.message === 'string' && data.message) {
          setError(data.message);
          return;
        }
        throw new Error();
      }
      const file = await response.blob();
      if (file.type !== 'application/zip' || !file.size) throw new Error();
      const disposition = response.headers.get('Content-Disposition') || '';
      const link = document.createElement('a');
      link.download = disposition.match(/filename="([a-z0-9._-]+\.zip)"/i)?.[1] || 'Mindful-Pages.zip';
      link.href = URL.createObjectURL(file);
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    } catch {
      setError('The download could not start. Please try again in this tab. You do not need to buy again.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="mt-8">
    <button type="button" className="btn-primary" disabled={busy} onClick={download}>
      <Download className="h-4 w-4"/>{busy ? 'Preparing download…' : label}
    </button>
    {error && <p role="alert" className="mt-4">{error}</p>}
  </div>;
}
