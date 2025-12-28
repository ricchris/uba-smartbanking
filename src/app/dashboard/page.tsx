'use client';

import { useEffect, useState } from 'react';
import BalanceSummary from '@/components/dashboard/balance-summary';
import RecentTransactions from '@/components/dashboard/recent-transactions';
import ActivityChart from '@/components/dashboard/activity-chart';
import { useUser } from '@/firebase';
import { generateGreeting } from '@/ai/flows/greeting-flow';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { user } = useUser();
  const [greeting, setGreeting] = useState('');
  const [isLoadingGreeting, setIsLoadingGreeting] = useState(true);

  useEffect(() => {
    async function getGreeting() {
      if (user?.displayName) {
        setIsLoadingGreeting(true);
        try {
          const result = await generateGreeting({ name: user.displayName });
          setGreeting(result.greeting);
        } catch (error) {
          console.error('Failed to generate greeting:', error);
          // Fallback greeting
          setGreeting(`Welcome back, ${user.displayName.split(' ')[0]}!`);
        } finally {
          setIsLoadingGreeting(false);
        }
      } else {
         setGreeting('Welcome back!');
         setIsLoadingGreeting(false);
      }
    }

    getGreeting();
  }, [user]);

  return (
    <div className="flex flex-col gap-6">
      {isLoadingGreeting ? (
        <Skeleton className="h-9 w-1/2" />
      ) : (
        <h1 className="text-3xl font-headline font-bold tracking-tight">
          {greeting}
        </h1>
      )}
      <BalanceSummary />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-5">
          <ActivityChart />
        </div>
        <div className="lg:col-span-2">
          <RecentTransactions />
        </div>
      </div>
    </div>
  );
}
