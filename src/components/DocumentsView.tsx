import { useState } from 'react';
import { CheckCircle2, FileCheck2, FileText, Upload } from 'lucide-react';
import { Benefit } from '../types/benefits';

export interface DocumentRecord {
  name: string;
  uploaded: boolean;
  fileName?: string;
  updatedAt?: string;
}

interface DocumentsViewProps {
  benefits: Benefit[];
  documents: Record<string, DocumentRecord>;
  onToggleDocument: (docName: string, fileName?: string) => void;
}

export function DocumentsView({
  benefits,
  documents,
  onToggleDocument,
}: DocumentsViewProps) {
  const [filter, setFilter] = useState<'all' | 'ready' | 'missing'>('all');

  // Collect unique document requirements and which benefits use them
  const docUsageMap = new Map<string, string[]>();
  for (const benefit of benefits) {
    for (const doc of benefit.requiredDocuments) {
      const list = docUsageMap.get(doc) ?? [];
      list.push(benefit.title);
      docUsageMap.set(doc, list);
    }
  }

  const allDocs = Array.from(docUsageMap.entries()).map(([name, usedBy]) => {
    const rec = documents[name];
    return {
      name,
      usedBy,
      uploaded: Boolean(rec?.uploaded),
      fileName: rec?.fileName,
      updatedAt: rec?.updatedAt,
    };
  });

  const readyCount = allDocs.filter((d) => d.uploaded).length;
  const pct = allDocs.length > 0 ? Math.round((readyCount / allDocs.length) * 100) : 0;

  const visibleDocs = allDocs.filter((d) => {
    if (filter === 'ready') return d.uploaded;
    if (filter === 'missing') return !d.uploaded;
    return true;
  });

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
              <FileCheck2 className="h-3.5 w-3.5" />
              Student Document Vault
            </span>
            <h1 className="font-display mt-3 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Prepare your verification documents
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Keep your PDFs and IDs ready once so applying for any benefit takes seconds.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 sm:w-60 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-500 dark:text-slate-400">Vault Readiness</span>
              <span className="text-violet-700 dark:text-violet-300">{pct}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className="h-full rounded-full bg-violet-600 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="mt-1.5 block text-[11px] text-slate-500 dark:text-slate-400">
              {readyCount} of {allDocs.length} documents ready
            </span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-5 flex gap-2">
          {(
            [
              { id: 'all', label: `All (${allDocs.length})` },
              { id: 'ready', label: `Ready (${readyCount})` },
              { id: 'missing', label: `Needed (${allDocs.length - readyCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === tab.id
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {visibleDocs.map((doc) => (
          <article
            key={doc.name}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      doc.uploaded
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {doc.uploaded ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <FileText className="h-5 w-5" />
                    )}
                  </span>
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {doc.name}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Used by {doc.usedBy.length} {doc.usedBy.length === 1 ? 'benefit' : 'benefits'}:{' '}
                      {doc.usedBy.slice(0, 2).join(', ')}
                      {doc.usedBy.length > 2 ? ` +${doc.usedBy.length - 2} more` : ''}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    doc.uploaded
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  }`}
                >
                  {doc.uploaded ? 'Ready' : 'Needed'}
                </span>
              </div>

              {doc.uploaded && (doc.fileName || doc.updatedAt) && (
                <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                  {doc.fileName && <span className="font-medium">{doc.fileName}</span>}
                  {doc.fileName && doc.updatedAt && ' · '}
                  {doc.updatedAt && <span>Updated {doc.updatedAt}</span>}
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition">
                <Upload className="h-3.5 w-3.5" />
                <span>{doc.uploaded ? 'Replace File' : 'Attach PDF / Photo'}</span>
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onToggleDocument(doc.name, file.name);
                  }}
                />
              </label>

              <button
                type="button"
                onClick={() => onToggleDocument(doc.name)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition"
              >
                {doc.uploaded ? 'Mark as Needed' : 'Mark as Ready'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
