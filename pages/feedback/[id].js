// Demo code for [id].js (feedback page)
import React from 'react';
import Link from 'next/link';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../api/auth/[...nextauth]';
import Header from '../../components/Header';
import FeedbackCard from '../../components/FeedbackCard';

const prisma = require('../../lib/db');

export async function getServerSideProps({ req, res, params }) {
  const session = await getServerSession(req, res, authOptions);
  if (!session?.user?.email) return { redirect: { destination: '/', permanent: false } };

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return { notFound: true };

  const record = await prisma.resumeAnalysis.findFirst({ where: { id: params.id, userId: user.id } });
  if (!record) return { notFound: true };

  return { props: { record: { id: record.id, fileName: record.originalFileName, createdAt: record.createdAt.toISOString(), analysis: record.analysisResult } } };
}

const FeedbackPage = ({ record }) => {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <div className="mx-auto max-w-5xl px-5 py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">Resume roast complete</p>
            <h1 className="mt-2 truncate text-3xl font-black text-slate-950">{record.fileName}</h1>
          </div>
          <Link href="/upload" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700">
            Analyze another PDF
          </Link>
        </div>
        <FeedbackCard analysis={record.analysis} />
      </div>
    </main>
  );
};

export default FeedbackPage;
