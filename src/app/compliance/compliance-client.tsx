"use client";

import { useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { runComplianceReport } from "./actions";
import { ComplianceChart } from "@/components/compliance/compliance-chart";
import type { Transaction } from "@/lib/types";

const mockTransactions: Transaction[] = [
  {
    id: 'txn-1',
    transactionDate: '2024-07-29T10:00:00Z',
    description: 'Netflix Subscription',
    amount: 5500,
    currency: 'NGN',
    transactionType: 'debit',
    status: 'Completed',
    category: 'Subscription',
    accountId: 'acc-1',
    userId: '1',
  },
  {
    id: 'txn-2',
    transactionDate: '2024-07-28T09:00:00Z',
    description: 'Salary Deposit',
    amount: 500000,
    currency: 'NGN',
    transactionType: 'credit',
    status: 'Completed',
    category: 'Income',
    accountId: 'acc-1',
    userId: '1',
  },
  {
    id: 'txn-3',
    transactionDate: '2024-07-27T18:30:00Z',
    description: 'Shoprite Groceries',
    amount: 12850,
    currency: 'NGN',
    transactionType: 'debit',
    status: 'Completed',
    category: 'Groceries',
    accountId: 'acc-2',
    userId: '1',
  },
  {
    id: 'txn-4',
    transactionDate: '2024-07-26T12:15:00Z',
    description: 'Transfer to Jane Doe',
    amount: 25000,
    currency: 'NGN',
    transactionType: 'debit',
    status: 'Completed',
    category: 'Transfer',
    accountId: 'acc-1',
    userId: '1',
  },
  {
    id: 'txn-5',
    transactionDate: '2024-07-25T15:00:00Z',
    description: 'Ikeja Electric Bill',
    amount: 8000,
    currency: 'NGN',
    transactionType: 'debit',
    status: 'Completed',
    category: 'Utilities',
    accountId: 'acc-2',
    userId: '1',
  },
];

const sampleTransactionalData = JSON.stringify(
    mockTransactions.slice(0, 5),
    null,
    2
);

interface VisualizationData {
    chartType: "bar" | "line" | "pie";
    labels: string[];
    data: number[];
}

interface ReportResult {
    insights: string;
    visualizationData: VisualizationData;
}

export default function ComplianceClient() {
  const [transactionalData, setTransactionalData] = useState(sampleTransactionalData);
  const [result, setResult] = useState<ReportResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateReport = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await runComplianceReport({ transactionalData });

    if (response.error) {
      setError(response.error);
    } else if (response.insights && response.visualizationData) {
      setResult({
        insights: response.insights,
        visualizationData: response.visualizationData,
      });
    } else {
        setError("An unexpected error occurred. The report data is incomplete.")
    }

    setIsLoading(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Transactional Data Input</CardTitle>
          <CardDescription>
            Enter transactional data in JSON format to generate a compliance
            report.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={transactionalData}
            onChange={(e) => setTransactionalData(e.target.value)}
            className="min-h-[400px] font-mono text-xs"
            placeholder="Paste your JSON data here..."
          />
          <Button onClick={handleGenerateReport} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Compliance Report"
            )}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Compliance Report</CardTitle>
          <CardDescription>
            AI-generated insights and visualizations based on the provided data.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {isLoading && (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {!isLoading && !error && !result && (
            <div className="text-center text-muted-foreground py-8">
              <p>Your report will be displayed here.</p>
            </div>
          )}

          {result && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-semibold">Insights</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {result.insights}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Visualization</h3>
                <div className="rounded-lg border p-4">
                  <ComplianceChart data={result.visualizationData} />
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
