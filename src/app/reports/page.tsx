import ActivityChart from "@/components/dashboard/activity-chart";
import CategorySpendingChart from "@/components/reports/category-spending-chart";

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold tracking-tight">
          Financial Reports
        </h1>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <ActivityChart />
        <CategorySpendingChart />
      </div>

    </div>
  );
}
