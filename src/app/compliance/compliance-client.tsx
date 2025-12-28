
"use client";

import { useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { query, collectionGroup, where } from "firebase/firestore";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { runComplianceReport } from "./actions";
import { ComplianceChart } from "@/components/compliance/compliance-chart";
import type { Transaction } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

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
  const [result, setResult] = useState<ReportResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useUser();
  const firestore = useFirestore();

  const transactionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
        collectionGroup(firestore, 'transactions'),
        where('userId', '==', user.uid)
    );
  }, [firestore, user]);

  const { data: transactions, isLoading: isLoadingTransactions } = useCollection<Transaction>(transactionsQuery);

  const handleGenerateReport = async () => {
    if (!transactions || transactions.length === 0) {
      setError("No transaction data is available to generate a report.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setResult(null);

    const transactionalData = JSON.stringify(transactions);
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

    setIsGenerating(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Compliance Analysis</CardTitle>
          <CardDescription>
            Generate an AI-powered compliance report based on your live transaction data.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {isLoadingTransactions ? (
                 <div className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-32 w-full" />
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="rounded-lg border bg-muted p-4">
                        <p className="text-sm text-muted-foreground">
                            This tool will analyze all <strong>{transactions?.length || 0}</strong> of your transactions to identify potential compliance issues, such as suspicious activity or fraud patterns.
                        </p>
                    </div>
                     <Button onClick={handleGenerateReport} disabled={isGenerating || !transactions || transactions.length === 0}>
                        {isGenerating ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generating Report...
                        </>
                        ) : (
                        "Generate Compliance Report"
                        )}
                    </Button>
                </div>
            )}
         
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

          {isGenerating && (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {!isGenerating && !error && !result && (
            <div className="text-center text-muted-foreground py-8">
              <p>Your report will be displayed here after generation.</p>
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
