import BalanceSummary from "@/components/dashboard/balance-summary";
import RecentTransactions from "@/components/dashboard/recent-transactions";
import ActivityChart from "@/components/dashboard/activity-chart";
import { mockUser } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-headline font-bold tracking-tight">
        Welcome back, {mockUser.name}!
      </h1>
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
