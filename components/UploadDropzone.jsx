// Demo code for UploadDropzone.jsx
import React, { useRef, useState } from 'react';

const UploadDropzone = ({ onFile, disabled }) => {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);

  const selectFile = (candidate) => {
    setError('');
    if (!candidate) return;
    const isPdf = candidate.type === 'application/pdf' || candidate.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setError('Only PDF resumes are accepted. DOC, DOCX, TXT, and image files are not allowed.');
      setFile(null);
      onFile(null);
      return;
    }
    if (candidate.size > 5 * 1024 * 1024) {
      setError('This PDF is larger than the 5 MB limit.');
      setFile(null);
      onFile(null);
      return;
    }
    setFile(candidate);
    onFile(candidate);
  };

  const remove = () => { setFile(null); setError(''); onFile(null); if (inputRef.current) inputRef.current.value = ''; };

  return (
    <div>
      <div
        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => { event.preventDefault(); setDragging(false); selectFile(event.dataTransfer.files?.[0]); }}
        className={`rounded-2xl border-2 border-dashed p-8 text-center transition ${dragging ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 bg-slate-50'}`}
      >
        <input ref={inputRef} type="file" accept="application/pdf,.pdf" className="hidden" disabled={disabled} onChange={(event) => selectFile(event.target.files?.[0])} />
        {file ? (
          <div className="flex flex-col items-center"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-xl font-black text-indigo-700">PDF</div><p className="mt-4 max-w-md truncate font-semibold text-slate-900">{file.name}</p><p className="mt-1 text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p><button type="button" onClick={remove} className="mt-4 text-sm font-bold text-red-600 hover:text-red-800">Remove file</button></div>
        ) : (
          <div><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm text-2xl">📄</div><p className="mt-4 text-lg font-bold text-slate-900">Drop your resume here</p><p className="mt-1 text-sm text-slate-500">Upload your resume in PDF format only</p><p className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-400">Maximum file size: 5 MB</p><button type="button" disabled={disabled} onClick={() => inputRef.current?.click()} className="mt-5 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-50">Browse PDF</button></div>
        )}
      </div>
      {error && <p className="mt-3 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
};

export default UploadDropzone;
