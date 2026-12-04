// Demo code for FeedbackCard.jsx
import React from 'react';

const scoreStyle = (score) => {
  if (score >= 80) return 'bg-emerald-100 text-emerald-700 border-emerald-200';
  if (score >= 60) return 'bg-amber-100 text-amber-700 border-amber-200';
  return 'bg-red-100 text-red-700 border-red-200';
};

const FeedbackCard = ({ feedback, analysis }) => {
  if (!analysis) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h3 className="font-semibold text-slate-900">Feedback</h3>
        <p className="mt-2 text-slate-600">{feedback || 'Your resume analysis will appear here.'}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-[220px_1fr]">
        <div className={`flex min-h-44 flex-col items-center justify-center rounded-2xl border ${scoreStyle(analysis.overallScore)}`}>
          <span className="text-5xl font-black">{analysis.overallScore}</span>
          <span className="mt-1 text-sm font-bold uppercase tracking-wider">Overall score</span>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">The roast</p>
          <p className="mt-3 text-lg font-medium leading-8 text-slate-800">“{analysis.roastSummary}”</p>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <h3 className="font-bold text-emerald-900">Strengths</h3>
          <div className="mt-3 space-y-3">
            {analysis.strengths.map((item, index) => <div key={index}><p className="font-semibold text-emerald-900">{item.title}</p><p className="text-sm text-emerald-800">{item.description}</p></div>)}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-end justify-between"><h3 className="font-bold text-slate-900">ATS compatibility</h3><span className={`rounded-full border px-3 py-1 text-sm font-bold ${scoreStyle(analysis.atsAnalysis.score)}`}>{analysis.atsAnalysis.score}/100</span></div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
            {analysis.atsAnalysis.issues.map((issue, index) => <li key={index}>{issue}</li>)}
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <h3 className="font-bold text-slate-900">What needs work</h3>
        <div className="mt-4 space-y-3">
          {analysis.weaknesses.map((item, index) => (
            <div key={index} className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-3"><p className="font-semibold text-slate-900">{item.title}</p><span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold uppercase text-slate-600">{item.severity}</span></div>
              <p className="mt-2 text-sm font-medium text-red-700">{item.roast}</p>
              <p className="mt-1 text-sm text-slate-600">{item.explanation}</p>
              <p className="mt-2 text-sm font-semibold text-indigo-700">Fix: {item.suggestion}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <h3 className="font-bold text-slate-900">Section scores</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {analysis.sectionAnalysis.map((item, index) => <div key={index} className="rounded-xl bg-slate-50 p-4"><div className="flex justify-between"><span className="font-semibold">{item.section}</span><span className="font-bold">{item.score}</span></div><p className="mt-1 text-sm text-slate-600">{item.feedback}</p></div>)}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <h3 className="font-bold text-slate-900">Bullet point upgrades</h3>
        <div className="mt-4 space-y-4">
          {analysis.bulletPointImprovements.map((item, index) => <div key={index} className="grid gap-3 rounded-xl border border-slate-200 p-4 md:grid-cols-2"><div><p className="text-xs font-bold uppercase text-slate-400">Before</p><p className="mt-1 text-sm text-slate-700">{item.original}</p><p className="mt-2 text-sm italic text-red-700">“{item.roast}”</p></div><div><p className="text-xs font-bold uppercase text-indigo-500">Rewrite</p><p className="mt-1 text-sm font-semibold text-slate-900">{item.improved}</p><p className="mt-2 text-xs text-slate-500">{item.explanation}</p></div></div>)}
        </div>
      </section>

      <section className="rounded-2xl bg-slate-900 p-6 text-white">
        <h3 className="font-bold">Final recommendations</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-200">{analysis.finalRecommendations.map((item, index) => <li key={index}>{item}</li>)}</ol>
      </section>
    </div>
  );
}

export default FeedbackCard;
