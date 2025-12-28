import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { columns } from "@/components/transactions/columns";
import { DataTable } from "@/components/transactions/data-table";
import { mockTransactions } from "@/lib/data";

export default function TransactionsPage() {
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
            <DataTable columns={columns} data={mockTransactions} />
        </CardContent>
      </Card>
    </div>
  );
}
