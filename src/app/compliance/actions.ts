"use server";

import {
  generateComplianceReport,
  type ComplianceReportInput,
} from "@/ai/flows/automated-compliance-reports";

export async function runComplianceReport(input: ComplianceReportInput) {
  try {
    const result = await generateComplianceReport(input);
    if (!result || !result.visualizationData) {
      throw new Error("Invalid response from AI model.");
    }
    
    // The visualizationData is a stringified JSON. We need to parse it.
    let parsedVisualizationData;
    try {
        parsedVisualizationData = JSON.parse(result.visualizationData);
    } catch (e) {
        console.error("Failed to parse visualization data:", result.visualizationData, e);
        throw new Error("Failed to parse visualization data from AI model. The format was invalid.");
    }

    return {
      insights: result.insights,
      visualizationData: parsedVisualizationData,
    };
  } catch (error) {
    console.error("Compliance report generation failed:", error);
    if (error instanceof Error) {
        return { error: error.message };
    }
    return { error: "An unknown error occurred while generating the compliance report." };
  }
}
