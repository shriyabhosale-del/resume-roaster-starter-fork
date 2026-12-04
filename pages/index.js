import React from 'react';
import Link from 'next/link';
import { signIn, useSession } from 'next-auth/react';
import Header from '../components/Header';

export default function Home() {
  const { data: session } = useSession();
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-indigo-600">AI-powered resume review</p>
            <h1 className="mt-5 text-5xl font-black leading-tight text-slate-950 md:text-6xl">Get roasted. <span className="text-indigo-600">Then get hired.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Upload a PDF resume and receive a witty, practical review covering your strengths, weaknesses, ATS compatibility, and better bullet points.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {session ? <Link href="/upload" className="rounded-xl bg-indigo-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-indigo-200">Roast my resume</Link> : <button onClick={() => signIn('google', { callbackUrl: '/upload' })} className="rounded-xl bg-indigo-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-indigo-200">Sign in with Google</button>}
              <span className="flex items-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600">PDF only · 5 MB max</span>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-card">
            <div className="flex items-center justify-between"><span className="text-sm font-bold text-slate-500">Resume health</span><span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">64 / 100</span></div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[64%] rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" /></div>
            <div className="mt-7 rounded-2xl bg-slate-900 p-5 text-white"><p className="text-xs font-bold uppercase tracking-widest text-indigo-300">The roast</p><p className="mt-3 font-medium leading-7">“This resume has more buzzwords than measurable impact. Let's give every achievement a number—and a pulse.”</p></div>
          </div>
        </div>
        <div className="mt-16 grid gap-4 text-center md:grid-cols-3">{['1. Upload PDF', '2. Groq analyzes', '3. View fixes'].map((step) => <div key={step} className="rounded-2xl border border-slate-200 bg-white p-5 font-bold text-slate-700">{step}</div>)}</div>
      </section>
    </main>
  );
}
