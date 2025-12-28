import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import ActivityChart from "@/components/dashboard/activity-chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold tracking-tight">
          Financial Reports
        </h1>
        <div className="flex gap-2">
            <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export PDF
            </Button>
            <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export CSV
            </Button>
        </div>
      </div>
      
      <div className="grid gap-6">
        <ActivityChart />
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Category Breakdown</CardTitle>
                <CardDescription>Your spending by category for the last 30 days.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Category spending chart will be available soon.</p>
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
