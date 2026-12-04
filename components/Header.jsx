import React from 'react';
import Link from 'next/link';
import { signIn, signOut, useSession } from 'next-auth/react';

export default function Header() {
  const { data: session, status } = useSession();
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2 font-black text-slate-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">R</span>
          ResumeRoast
        </Link>
        <nav className="flex items-center gap-3">
          {session && <Link href="/upload" className="hidden text-sm font-semibold text-slate-600 sm:block">Upload</Link>}
          {status === 'authenticated' ? (
            <button onClick={() => signOut()} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700">
              Sign out
            </button>
          ) : (
            <button onClick={() => signIn('google', { callbackUrl: '/upload' })} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white">
              Sign in
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}