
'use client';

import { useMemo } from 'react';
import { collection, query, where, collectionGroup } from 'firebase/firestore';
import { subDays, startOfDay } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Account, Transaction } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';


export default function BalanceSummary() {
  const { user } = useUser();
  const firestore = useFirestore();

  const accountsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, `users/${user.uid}/accounts`)
    );
  }, [firestore, user]);

  const { data: accounts, isLoading: isLoadingAccounts } = useCollection<Account>(accountsQuery);

  const thirtyDaysAgo = useMemo(() => subDays(new Date(), 30).toISOString(), []);
  
  const transactionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collectionGroup(firestore, 'transactions'),
      where('userId', '==', user.uid),
      where('transactionDate', '>=', thirtyDaysAgo)
    );
  }, [firestore, user, thirtyDaysAgo]);

  const { data: recentTransactions, isLoading: isLoadingTransactions } = useCollection<Transaction>(transactionsQuery);

  const { totalBalance, savingsAccount, monthlyIncome, monthlyExpenses } = useMemo(() => {
    const totalBalance = accounts?.reduce((sum, acc) => sum + acc.balance, 0) || 0;
    const savingsAccount = accounts?.find(a => a.accountType === 'Savings') || null;
    
    const { income, expenses } = (recentTransactions || []).reduce((acc, tx) => {
        if (tx.transactionType === 'credit') {
            acc.income += tx.amount;
        } else if (tx.transactionType === 'debit') {
            acc.expenses += tx.amount;
        }
        return acc;
    }, { income: 0, expenses: 0 });

    return { totalBalance, savingsAccount, monthlyIncome: income, monthlyExpenses: expenses };
  }, [accounts, recentTransactions]);
  
  const isLoading = isLoadingAccounts || isLoadingTransactions;

  const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  }

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="h-[128px]" />
        <Skeleton className="h-[128px]" />
        <Skeleton className="h-[128px]" />
        <Skeleton className="h-[128px]" />
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
          <Wallet className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(totalBalance)}</div>
          <p className="text-xs text-muted-foreground">+2.1% from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Savings Account</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(savingsAccount?.balance || 0)}</div>
           <p className="text-xs text-muted-foreground">Account: {savingsAccount?.accountNumber || 'N/A'}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Income (30 days)</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(monthlyIncome)}</div>
          <p className="text-xs text-muted-foreground">Based on recent activity</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Expenses (30 days)</CardTitle>
          <TrendingDown className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(monthlyExpenses)}</div>
          <p className="text-xs text-muted-foreground">Based on recent activity</p>
        </CardContent>
      </Card>
    </div>
  );
}
