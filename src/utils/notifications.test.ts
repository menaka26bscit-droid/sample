import { describe, expect, it } from 'vitest';
import { createNotifications } from './notifications';

describe('createNotifications', () => {
  const now = new Date(2026, 11, 26, 12);

  it('creates notifications for recent activity and newly added benefits', () => {
    const notifications = createNotifications(
      [
        {
          id: 'activity-1',
          title: 'Application update',
          detail: 'Your application was reviewed.',
          timestamp: '2026-12-25',
        },
      ],
      [
        {
          id: 'new-grant',
          title: 'New Student Grant',
          provider: 'Campus',
          valueLabel: '$500',
          deadline: 'Rolling',
        },
      ],
      [],
      now
    );

    expect(notifications.map(({ kind }) => kind)).toEqual(['new-benefit', 'update']);
    expect(notifications[0].id).toBe('new-benefit:new-grant');
  });

  it('reminds about deadlines due within 14 days, but not expired or rolling ones', () => {
    const notifications = createNotifications(
      [],
      [
        {
          id: 'due-today',
          title: 'Due Today',
          provider: 'Campus',
          valueLabel: '$100',
          deadline: '2026-12-26',
        },
        {
          id: 'due-soon',
          title: 'Due Soon',
          provider: 'Campus',
          valueLabel: '$200',
          deadline: '2027-01-09',
        },
        {
          id: 'too-late',
          title: 'Due Later',
          provider: 'Campus',
          valueLabel: '$300',
          deadline: '2027-01-10',
        },
        {
          id: 'expired',
          title: 'Expired',
          provider: 'Campus',
          valueLabel: '$400',
          deadline: '2026-12-25',
        },
        {
          id: 'rolling',
          title: 'Rolling',
          provider: 'Campus',
          valueLabel: '$500',
          deadline: 'Rolling',
        },
      ],
      ['due-today', 'due-soon', 'too-late', 'expired', 'rolling'],
      now
    );

    expect(notifications.map(({ id }) => id)).toEqual([
      'reminder:due-today',
      'reminder:due-soon',
    ]);
    expect(notifications[0].title).toBe('Deadline today');
  });
});
