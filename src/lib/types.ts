export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  initials: string;
};

export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'NGN';
  type: 'debit' | 'credit';
  status: 'Completed' | 'Pending' | 'Failed';
  category: 'Subscription' | 'Salary' | 'Groceries' | 'Utilities' | 'Transfer' | 'Withdrawal' | 'Shopping' | 'Other';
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
  subject: string;
  description: string;
  date: string;
  status: 'Open' | 'In Progress' | 'Resolved';
};
