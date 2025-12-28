'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { collectionGroup, query, where } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { columns } from "@/components/transactions/columns";
import { DataTable } from "@/components/transactions/data-table";
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Transaction } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function TransactionsPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const transactionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collectionGroup(firestore, 'transactions'),
      where('userId', '==', user.uid)
    );
  }, [firestore, user]);

  const { data: transactions, isLoading } = useCollection<Transaction>(transactionsQuery);

  const filteredTransactions = useMemo(() => {
    if (!transactions) return [];
    if (!searchQuery) return transactions;
    return transactions.filter(transaction => 
      transaction.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [transactions, searchQuery]);

  return (
    <div className="flex flex-col gap-6">
       <h1 className="text-3xl font-headline font-bold tracking-tight">
        Transactions
      </h1>
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : (
              <DataTable columns={columns} data={filteredTransactions || []} />
            )}
        </CardContent>
      </Card>
    </div>
  );
}
