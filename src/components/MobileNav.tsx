import { Bookmark, CheckCircle2, ClipboardList, Compass, HelpCircle } from 'lucide-react';
import { NavTab } from './Header';

interface MobileNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  savedCount: number;
  applicationsCount: number;
}

const MOBILE_ITEMS: { id: NavTab; label: string; icon: typeof Compass }[] = [
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'eligibility', label: 'Check', icon: CheckCircle2 },
  { id: 'applications', label: 'Tracker', icon: ClipboardList },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'guides', label: 'Guides', icon: HelpCircle },
];

export function MobileNav({
  activeTab,
  onSelectTab,
  savedCount,
  applicationsCount,
}: MobileNavProps) {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/90 bg-white/95 backdrop-blur-md md:hidden pb-safe dark:border-slate-800/90 dark:bg-slate-950/95"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 px-1 pt-1.5">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badge =
            item.id === 'saved' && savedCount > 0
              ? savedCount
              : item.id === 'applications' && applicationsCount > 0
                ? applicationsCount
                : null;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-medium transition ${
                isActive
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <span
                className={`relative flex h-7 w-11 items-center justify-center rounded-full transition ${
                  isActive ? 'bg-blue-50 dark:bg-blue-950/70' : ''
                }`}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                {badge !== null && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                    {badge}
                  </span>
                )}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
