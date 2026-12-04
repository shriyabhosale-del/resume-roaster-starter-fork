import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useSession, signIn } from 'next-auth/react';
import Header from '../components/Header';
import UploadDropzone from '../components/UploadDropzone';

// Demo code for upload.js (page)
export default function UploadPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (status === 'authenticated') fetch('/api/analyses').then((r) => r.ok ? r.json() : { analyses: [] }).then((data) => setHistory(data.analyses || []));
  }, [status]);

  const analyze = async () => {
    if (!file) { setError('Please select a PDF resume first.'); return; }
    setLoading(true); setError('');
    const body = new FormData(); body.append('resume', file);
    try {
      const response = await fetch('/api/upload', { method: 'POST', body });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The resume could not be analyzed.');
      router.push(`/feedback/${data.id}`);
    } catch (caught) { setError(caught.message); }
    finally { setLoading(false); }
  };

  if (status === 'loading') return <main className="min-h-screen bg-slate-50"><Header /></main>;
  if (status !== 'authenticated') return <main className="min-h-screen bg-slate-50"><Header /><div className="mx-auto max-w-lg px-5 pt-24 text-center"><h1 className="text-3xl font-black">Sign in to roast your resume</h1><p className="mt-3 text-slate-600">Authentication protects your resume analysis and history.</p><button onClick={() => signIn('google', { callbackUrl: '/upload' })} className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white">Continue with Google</button></div></main>;

  return (
    <main className="min-h-screen bg-slate-50"><Header /><div className="mx-auto max-w-6xl px-5 py-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card md:p-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">Resume analyzer</p><h1 className="mt-2 text-3xl font-black text-slate-950">Upload your resume</h1>
          <div className="mt-6"><UploadDropzone onFile={setFile} disabled={loading} /></div>
          {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
          <button onClick={analyze} disabled={!file || loading} className="mt-5 w-full rounded-xl bg-indigo-600 px-5 py-4 font-bold text-white shadow-lg shadow-indigo-100 disabled:cursor-not-allowed disabled:opacity-50">{loading ? 'Parsing PDF and asking Groq GPT-OSS…' : 'Roast My Resume'}</button>
        </section>
        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card"><h2 className="font-black text-slate-900">Analysis history</h2>{history.length === 0 ? <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No roasts yet. Your first result will appear here.</p> : <div className="mt-4 space-y-3">{history.map((item) => <button key={item.id} onClick={() => router.push(`/feedback/${item.id}`)} className="w-full rounded-xl border border-slate-200 p-4 text-left hover:border-indigo-300"><div className="flex justify-between gap-3"><span className="truncate text-sm font-bold text-slate-800">{item.originalFileName}</span><span className="text-sm font-black text-indigo-600">{item.overallScore}</span></div><p className="mt-2 truncate text-xs text-slate-500">{item.roastSummary}</p></button>)}</div>}</aside>
      </div>
    </div></main>
  );
}
