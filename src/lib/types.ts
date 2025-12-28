export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  initials: string;
};

export type Transaction = {
  id: string;
  transactionDate: string;
  description: string;
  amount: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'NGN';
  transactionType: 'debit' | 'credit';
  status: 'Completed' | 'Pending' | 'Failed';
  category: string;
  accountId: string;
  userId: string;
};

export type Account = {
  id: string;
  accountType: 'Savings' | 'Checking';
  balance: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'NGN';
  accountNumber: string;
  userId: string;
};

export type Notification = {
  id: string;
  userId: string;
  notificationType: string;
  message: string;
  timestamp: string;
  isRead: boolean;
};

export type Complaint = {
    id: string;
    userId: string;
    complaintType: string;
    description: string;
    submissionDate: string;
    status: 'Open' | 'In Progress' | 'Resolved';
    resolutionDetails?: string;
    createdAt: string;
    updatedAt: string;
};
