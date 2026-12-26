import { useState } from 'react';
import { Bell, BellRing, CalendarClock, Check, Sparkles } from 'lucide-react';
import { StudentNotification } from '../utils/notifications';

interface NotificationCenterProps {
  notifications: StudentNotification[];
  readNotificationIds: string[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onSelectNotification: (notification: StudentNotification) => void;
}

export function NotificationCenter({
  notifications,
  readNotificationIds,
  onMarkRead,
  onMarkAllRead,
  onSelectNotification,
}: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(
    (notification) => !readNotificationIds.includes(notification.id)
  ).length;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={`Notifications (${unreadCount} unread)`}
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'notification-panel' : undefined}
        title="Notifications"
        className="relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
      >
        {unreadCount > 0 ? <BellRing className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <section
          id="notification-panel"
          aria-label="Notifications"
          className="absolute right-0 top-full z-50 mt-3 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Notifications
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {unreadCount ? `${unreadCount} unread` : 'You’re all caught up'}
              </p>
            </div>
            <button
              type="button"
              onClick={onMarkAllRead}
              disabled={unreadCount === 0}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline disabled:cursor-default disabled:text-slate-400 disabled:no-underline dark:text-blue-400 dark:disabled:text-slate-500"
            >
              <Check className="h-3.5 w-3.5" />
              Mark all read
            </button>
          </div>

          {notifications.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No notifications yet.
            </p>
          ) : (
            <ul className="max-h-[min(70vh,32rem)] overflow-y-auto">
              {notifications.map((notification) => {
                const isRead = readNotificationIds.includes(notification.id);
                const Icon =
                  notification.kind === 'reminder'
                    ? CalendarClock
                    : notification.kind === 'new-benefit'
                      ? Sparkles
                      : BellRing;
                const label =
                  notification.kind === 'reminder'
                    ? 'Reminder'
                    : notification.kind === 'new-benefit'
                      ? 'New benefit'
                      : 'Important update';

                return (
                  <li key={notification.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (!isRead) onMarkRead(notification.id);
                        onSelectNotification(notification);
                        setIsOpen(false);
                      }}
                      className={`flex w-full items-start gap-3 border-b border-slate-100 px-4 py-3 text-left transition last:border-b-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60 ${
                        isRead ? 'opacity-70' : 'bg-blue-50/50 dark:bg-blue-950/20'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                          notification.kind === 'reminder'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
                            : notification.kind === 'new-benefit'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                              : 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                            {label}
                          </span>
                          {!isRead && (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                          )}
                        </span>
                        <span className="mt-0.5 block text-sm font-semibold text-slate-900 dark:text-white">
                          {notification.title}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {notification.detail}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
