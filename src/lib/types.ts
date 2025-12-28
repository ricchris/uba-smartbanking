export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  initials: string;
};

export type Transaction = {
  id: string;
  transactionDate: string; // Changed from 'date'
  description: string;
  amount: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'NGN';
  transactionType: 'debit' | 'credit'; // Changed from 'type'
  status: 'Completed' | 'Pending' | 'Failed';
  category: string;
  accountId: string;
  userId: string;
};

export type Account = {
  id: string;
  type: 'Savings' | 'Checking';
  balance: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'NGN';
  accountNumber: string;
};

export type Notification = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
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
