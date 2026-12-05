import Link from 'next/link';
import { useRouter } from 'next/router';

export default function AuthError() {
  const router = useRouter();
  const code = typeof router.query.error === 'string' ? router.query.error : 'Server configuration';
  const isOAuth = code === 'OAuthCallback' || code === 'OAuthSignin' || code === 'OAuthCreateAccount';
  const isAccessDenied = code === 'AccessDenied';

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
      <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">Authentication error</p>
        <h1 className="mt-3 text-3xl font-black text-slate-950">Google sign-in could not be completed</h1>
        {isAccessDenied ? (
          <p className="mt-4 text-slate-600">Google completed account selection, but NextAuth denied the sign-in callback. The deployment now allows Google login independently of database persistence.</p>
        ) : isOAuth ? (
          <p className="mt-4 text-slate-600">Verify that this Google OAuth redirect URI is registered:</p>
        ) : (
          <p className="mt-4 text-slate-600">The authentication server could not complete the sign-in request.</p>
        )}
        {isOAuth && (
          <code className="mt-4 block rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-800">
            http://localhost:3000/api/auth/callback/google
          </code>
        )}
        <p className="mt-3 text-xs font-bold text-slate-400">Error code: {code}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="rounded-xl border border-slate-200 px-5 py-3 font-bold text-slate-700">Back home</Link>
          <Link href="/upload" className="rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white">Try again</Link>
        </div>
      </div>
    </main>
  );
}
