import type { User, Notification, Complaint } from './types';

export const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/10/100/100',
  initials: 'JD',
};


export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    title: 'Successful Transaction',
    description: 'Your payment of NGN 5,500 to Netflix was successful.',
    timestamp: '2024-07-29T10:00:00Z',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Credit Alert',
    description: 'You have received NGN 500,000 from your employer.',
    timestamp: '2024-07-28T09:00:00Z',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'System Update',
    description: 'We will be undergoing scheduled maintenance on Sunday.',
    timestamp: '2024-07-27T18:00:00Z',
    read: true,
  },
];
