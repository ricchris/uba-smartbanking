import type { User, Account, Notification, Complaint } from './types';

export const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/10/100/100',
  initials: 'JD',
};

export const mockAccounts: Account[] = [
  {
    id: 'acc-1',
    type: 'Savings',
    balance: 50000.75,
    currency: 'NGN',
    accountNumber: '**** **** **** 1234',
  },
  {
    id: 'acc-2',
    type: 'Checking',
    balance: 12500.0,
    currency: 'NGN',
    accountNumber: '**** **** **** 5678',
  },
];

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

export const mockComplaints: Complaint[] = [
    {
        id: 'comp-1',
        subject: 'Failed Transaction',
        description: 'A POS transaction of NGN 8,500 failed but my account was debited.',
        date: '2024-07-23',
        status: 'In Progress',
    },
    {
        id: 'comp-2',
        subject: 'Card not working',
        description: 'My debit card is not working on any ATM.',
        date: '2024-07-20',
        status: 'Resolved',
    }
]

// Note: mockTransactions has been removed as we are moving to live data.
export const mockTransactions: any[] = [];
