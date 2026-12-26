export type NotificationKind = 'update' | 'reminder' | 'new-benefit';

export interface StudentNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  detail: string;
  timestamp?: string;
  benefitId?: string;
}

interface ActivityNotificationSource {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
}

interface BenefitNotificationSource {
  id: string;
  title: string;
  provider: string;
  valueLabel: string;
  deadline: string;
}

export function createNotifications(
  activities: ActivityNotificationSource[],
  benefits: BenefitNotificationSource[],
  knownBenefitIds: string[],
  now = new Date()
): StudentNotification[] {
  const knownIds = new Set(knownBenefitIds);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const newBenefits = benefits
    .filter((benefit) => !knownIds.has(benefit.id))
    .map((benefit): StudentNotification => ({
      id: `new-benefit:${benefit.id}`,
      kind: 'new-benefit',
      title: benefit.title,
      detail: `${benefit.provider} · ${benefit.valueLabel}`,
      benefitId: benefit.id,
    }));

  const reminders = benefits
    .map((benefit) => ({
      benefit,
      daysUntilDeadline: getDaysUntilDeadline(benefit.deadline, today),
    }))
    .filter(
      (
        reminder
      ): reminder is {
        benefit: BenefitNotificationSource;
        daysUntilDeadline: number;
      } =>
        reminder.daysUntilDeadline !== null &&
        reminder.daysUntilDeadline >= 0 &&
        reminder.daysUntilDeadline <= 14
    )
    .sort((a, b) => a.daysUntilDeadline - b.daysUntilDeadline)
    .map(({ benefit, daysUntilDeadline }): StudentNotification => ({
      id: `reminder:${benefit.id}`,
      kind: 'reminder',
      title:
        daysUntilDeadline === 0
          ? 'Deadline today'
          : `Deadline in ${daysUntilDeadline} ${daysUntilDeadline === 1 ? 'day' : 'days'}`,
      detail: `${benefit.title} is due ${formatDeadline(benefit.deadline)}.`,
      benefitId: benefit.id,
    }));

  const updates = activities
    .slice()
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    .map(
      (activity): StudentNotification => ({
        id: `activity:${activity.id}`,
        kind: 'update',
        title: activity.title,
        detail: activity.detail,
        timestamp: activity.timestamp,
      })
    );

  return [...newBenefits, ...reminders, ...updates];
}

function getDaysUntilDeadline(deadline: string, today: Date): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(deadline);
  if (!match) return null;

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return Math.round((date.getTime() - today.getTime()) / 86_400_000);
}

function formatDeadline(deadline: string): string {
  const [, year, month, day] = /^(\d{4})-(\d{2})-(\d{2})$/.exec(deadline) ?? [];
  if (!year || !month || !day) return deadline;
  return new Date(Number(year), Number(month) - 1, Number(day)).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}
