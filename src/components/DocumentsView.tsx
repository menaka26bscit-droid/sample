import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileCheck2,
  FileText,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { getDocumentGuide } from '../data/benefits';
import { Benefit } from '../types/benefits';
import { getDocumentFileError } from '../utils/documents';

export interface DocumentRecord {
  name: string;
  uploaded: boolean;
  fileName?: string;
  storagePath?: string;
  updatedAt?: string;
}

interface DocumentsViewProps {
  benefits: Benefit[];
  documents: Record<string, DocumentRecord>;
  onToggleDocument: (docName: string) => void;
  onUploadDocument: (docName: string, file: File) => Promise<{ warning?: string }>;
  onOpenDocument: (record: DocumentRecord) => Promise<void>;
  onRemoveUploadedDocument: (docName: string) => Promise<void>;
}

export function DocumentsView({
  benefits,
  documents,
  onToggleDocument,
  onUploadDocument,
  onOpenDocument,
  onRemoveUploadedDocument,
}: DocumentsViewProps) {
  const [filter, setFilter] = useState<'all' | 'ready' | 'missing'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDocumentAction, setActiveDocumentAction] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<{
    tone: 'success' | 'warning' | 'error';
    message: string;
  } | null>(null);

  const handleUpload = async (docName: string, file: File) => {
    const fileError = getDocumentFileError(file);
    if (fileError) {
      setActionFeedback({ tone: 'error', message: fileError });
      return;
    }

    setActiveDocumentAction(docName);
    setActionFeedback(null);
    try {
      const result = await onUploadDocument(docName, file);
      setActionFeedback(
        result.warning
          ? { tone: 'warning', message: result.warning }
          : { tone: 'success', message: `${docName} was saved to your private vault.` }
      );
    } catch (error) {
      setActionFeedback({
        tone: 'error',
        message: error instanceof Error ? error.message : 'The document could not be uploaded.',
      });
    } finally {
      setActiveDocumentAction(null);
    }
  };

  const handleOpen = async (record: DocumentRecord) => {
    setActiveDocumentAction(record.name);
    setActionFeedback(null);
    try {
      await onOpenDocument(record);
      setActionFeedback({
        tone: 'success',
        message: `${record.name} opened using a temporary secure link.`,
      });
    } catch (error) {
      setActionFeedback({
        tone: 'error',
        message: error instanceof Error ? error.message : 'The document could not be opened.',
      });
    } finally {
      setActiveDocumentAction(null);
    }
  };

  const handleRemove = async (docName: string) => {
    setActiveDocumentAction(docName);
    setActionFeedback(null);
    try {
      await onRemoveUploadedDocument(docName);
      setActionFeedback({
        tone: 'success',
        message: `${docName} was removed from your private vault.`,
      });
    } catch (error) {
      setActionFeedback({
        tone: 'error',
        message: error instanceof Error ? error.message : 'The document could not be removed.',
      });
    } finally {
      setActiveDocumentAction(null);
    }
  };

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
    const guide = getDocumentGuide(name);
    return {
      name,
      description: guide.description,
      formatHint: guide.formatHint,
      category: guide.category,
      usedBy,
      uploaded: Boolean(rec?.uploaded),
      fileName: rec?.fileName,
      storagePath: rec?.storagePath,
      updatedAt: rec?.updatedAt,
    };
  });

  const readyCount = allDocs.filter((d) => d.uploaded).length;
  const pct = allDocs.length > 0 ? Math.round((readyCount / allDocs.length) * 100) : 0;

  const visibleDocs = allDocs.filter((d) => {
    if (filter === 'ready' && !d.uploaded) return false;
    if (filter === 'missing' && d.uploaded) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${d.name} ${d.description} ${d.category} ${d.usedBy.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  // Group all documents by category for the interactive preparation checklist
  const checklistGroups = Array.from(
    allDocs.reduce((map, doc) => {
      const group = map.get(doc.category) ?? [];
      group.push(doc);
      map.set(doc.category, group);
      return map;
    }, new Map<string, typeof allDocs>())
  ).sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
              <FileCheck2 className="h-3.5 w-3.5" />
              Required Documents
            </span>
            <h1 className="font-display mt-3 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Required Documents &amp; Descriptions
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Review every required document, what it needs to include, and keep files ready in your
              vault to speed up applications.
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Files are private to your account and shared only through temporary links.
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

        {/* Filter Pills & Search */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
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

          <div className="relative sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search document name or benefit..."
              aria-label="Search required documents"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>
      </section>

      {actionFeedback && (
        <div
          role={actionFeedback.tone === 'error' ? 'alert' : 'status'}
          className={`rounded-2xl border px-4 py-3 text-sm ${
            actionFeedback.tone === 'error'
              ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200'
              : actionFeedback.tone === 'warning'
                ? 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200'
                : 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
          }`}
        >
          {actionFeedback.message}
        </div>
      )}

      {/* Interactive Document Preparation Checklist */}
      <section
        aria-labelledby="document-checklist-heading"
        className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-4"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="document-checklist-heading"
                className="font-display text-lg font-bold text-slate-900 dark:text-white"
              >
                Document Preparation Checklist
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Check off each document as you gather it. Progress syncs with your Document Vault
                and benefits applications.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 sm:self-center dark:bg-emerald-950/60 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {readyCount}/{allDocs.length} completed
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {checklistGroups.map(([category, groupDocs]) => {
            const groupReady = groupDocs.filter((d) => d.uploaded).length;
            const groupPct = Math.round((groupReady / groupDocs.length) * 100);
            return (
              <div
                key={category}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/30"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {category}
                  </h3>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {groupReady}/{groupDocs.length}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${groupPct}%` }}
                  />
                </div>

                <ul className="mt-3 space-y-2">
                  {groupDocs.map((doc) => (
                    <li key={doc.name}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={doc.uploaded}
                        onClick={() => onToggleDocument(doc.name)}
                        className="flex w-full items-start gap-2.5 rounded-xl px-2 py-1.5 text-left transition hover:bg-white dark:hover:bg-slate-800/70"
                      >
                        <span
                          className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition ${
                            doc.uploaded
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                          }`}
                        >
                          {doc.uploaded && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-xs font-medium leading-snug ${
                              doc.uploaded
                                ? 'text-slate-400 line-through dark:text-slate-500'
                                : 'text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {doc.name}
                          </span>
                          <span className="block text-[11px] text-slate-400 dark:text-slate-500">
                            {doc.formatHint}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {visibleDocs.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            No documents match your search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 inline-flex items-center rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700"
          >
            Reset filters
          </button>
        </div>
      ) : (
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
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          {doc.name}
                        </h2>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="rounded-md bg-violet-50 px-2 py-0.5 font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                          {doc.category}
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {doc.formatHint}
                        </span>
                      </div>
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

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {doc.description}
                </p>

                <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                  Used by <strong className="text-slate-700 dark:text-slate-200">{doc.usedBy.length}</strong>{' '}
                  {doc.usedBy.length === 1 ? 'benefit' : 'benefits'}:{' '}
                  {doc.usedBy.slice(0, 2).join(', ')}
                  {doc.usedBy.length > 2 ? ` +${doc.usedBy.length - 2} more` : ''}
                </p>

                {doc.storagePath && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/60">
                    <span className="min-w-0 truncate text-xs font-medium text-slate-600 dark:text-slate-300">
                      {doc.fileName ?? 'Private document attached'}
                    </span>
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() => void handleOpen(doc)}
                        disabled={activeDocumentAction !== null}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline disabled:opacity-50 dark:text-blue-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Open
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleRemove(doc.name)}
                        disabled={activeDocumentAction !== null}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:underline disabled:opacity-50 dark:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                )}

                {doc.uploaded && !doc.storagePath && (doc.fileName || doc.updatedAt) && (
                  <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                    {doc.fileName && <span className="font-medium">{doc.fileName}</span>}
                    {doc.fileName && doc.updatedAt && ' · '}
                    {doc.updatedAt && <span>Updated {doc.updatedAt}</span>}
                    {doc.fileName && (
                      <p className="mt-1 text-[11px] text-amber-700 dark:text-amber-300">
                        Only the filename was saved previously. Reattach the file to store it securely.
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <label
                  className={`inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition ${
                    activeDocumentAction
                      ? 'cursor-not-allowed opacity-60'
                      : 'cursor-pointer hover:bg-blue-700'
                  }`}
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>
                    {activeDocumentAction === doc.name
                      ? 'Working...'
                      : doc.storagePath
                        ? 'Replace File'
                        : 'Attach PDF / Photo'}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    className="sr-only"
                    disabled={activeDocumentAction !== null}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.currentTarget.value = '';
                      if (file) void handleUpload(doc.name, file);
                    }}
                  />
                </label>

                <button
                  type="button"
                  onClick={() => onToggleDocument(doc.name)}
                  disabled={activeDocumentAction !== null}
                  className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition"
                >
                  {doc.uploaded ? 'Mark as Needed' : 'Mark as Ready'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
