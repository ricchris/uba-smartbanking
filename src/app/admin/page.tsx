
'use client';

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import AllUsersTab from '@/components/admin/all-users-tab';
import AllTransactionsTab from '@/components/admin/all-transactions-tab';
import AllComplianceReportsTab from '@/components/admin/all-compliance-reports-tab';

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-headline font-bold tracking-tight">
        Admin Dashboard
      </h1>
      <Tabs defaultValue="reports">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="reports">Compliance Reports</TabsTrigger>
          <TabsTrigger value="users">All Users</TabsTrigger>
          <TabsTrigger value="transactions">All Transactions</TabsTrigger>
        </TabsList>
        <TabsContent value="reports">
          <AllComplianceReportsTab />
        </TabsContent>
        <TabsContent value="users">
          <AllUsersTab />
        </TabsContent>
        <TabsContent value="transactions">
          <AllTransactionsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
