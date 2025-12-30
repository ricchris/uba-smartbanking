'use server';

/**
 * @fileOverview This file defines a Genkit flow for automated compliance reports.
 *
 * - generateComplianceReport - Generates a compliance report based on transactional data.
 * - ComplianceReportInput - The input type for the generateComplianceReport function.
 * - ComplianceReportOutput - The return type for the generateComplianceReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComplianceReportInputSchema = z.object({
  transactionalData: z.string().describe('A string containing transactional data in JSON format.'),
});
export type ComplianceReportInput = z.infer<typeof ComplianceReportInputSchema>;

const ComplianceReportOutputSchema = z.object({
  insights: z.string().describe('Insights and potential compliance issues identified in the data.'),
  visualizationData: z.string().describe('A valid JSON string for creating clear visualizations of compliance issues.'),
});
export type ComplianceReportOutput = z.infer<typeof ComplianceReportOutputSchema>;

export async function generateComplianceReport(input: ComplianceReportInput): Promise<ComplianceReportOutput> {
  return generateComplianceReportFlow(input);
}

const complianceReportPrompt = ai.definePrompt({
  name: 'complianceReportPrompt',
  input: {schema: ComplianceReportInputSchema},
  output: {schema: ComplianceReportOutputSchema},
  prompt: `You are a compliance officer analyzing transactional data to identify potential compliance issues such as fraud or suspicious activity.

Analyze the following transactional data and provide insights, potential compliance issues and data for visualizations.

Transactional Data: {{{transactionalData}}}

Provide insights in a concise paragraph. For visualizationData, you MUST return a valid, parsable JSON string with no trailing commas or syntax errors. Example format:
{
  "chartType": "bar",
  "labels": ["label1", "label2"],
  "data": [100, 200]
}`,
});

const generateComplianceReportFlow = ai.defineFlow(
  {
    name: 'generateComplianceReportFlow',
    inputSchema: ComplianceReportInputSchema,
    outputSchema: ComplianceReportOutputSchema,
  },
  async input => {
    const {output} = await complianceReportPrompt(input);
    return output!;
  }
);
