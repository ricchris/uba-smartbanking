

export type Transaction = {
  id?: string;
  transactionDate: any; // Allow serverTimestamp
  description: string;
  amount: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'GHS';
  transactionType: 'debit' | 'credit';
  status: 'Completed' | 'Pending' | 'Failed';
  category: string;
  accountId: string;
  userId: string;
};

export type Account = {
  id?: string;
  accountType: 'Savings' | 'Checking' | 'Student';
  balance: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'GHS';
  accountNumber: string;
  userId: string;
  createdAt: any; // Allow serverTimestamp
  updatedAt: any; // Allow serverTimestamp
};

export type User = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    dateOfBirth?: string;
    address?: string;
    createdAt: any; // Allow serverTimestamp
    updatedAt: any; // Allow serverTimestamp
    photoURL?: string;
};

export type Notification = {
  id: string;
  userId: string;
  notificationType: string;
  message: string;
  timestamp: any; // Allow serverTimestamp
  isRead: boolean;
};

export type Complaint = {
    id: string;
    userId: string;
    complaintType: string;
    description: string;
    submissionDate: any; // Allow serverTimestamp
    status: 'Open' | 'In Progress' | 'Resolved';
    resolutionDetails?: string;
    createdAt: any; // Allow serverTimestamp
    updatedAt: any; // Allow serverTimestamp
};

export type ComplianceReport = {
    id: string;
    reportType: string;
    generatedDate: string;
    dataSummary: string;
    findings: string;
    transactionIds: string[];
    createdAt: string;
    updatedAt: string;
};
