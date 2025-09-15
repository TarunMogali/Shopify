'use server';

/**
 * @fileOverview A data insights AI agent that identifies significant trends and anomalies in Shopify data.
 *
 * - generateDataInsights - A function that handles the data insights generation process.
 * - GenerateDataInsightsInput - The input type for the generateDataInsights function.
 * - GenerateDataInsightsOutput - The return type for the generateDataInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDataInsightsInputSchema = z.object({
  totalCustomers: z.number().describe('The total number of customers.'),
  totalOrders: z.number().describe('The total number of orders.'),
  totalRevenue: z.number().describe('The total revenue.'),
  ordersByDate: z.string().describe('Orders by date in JSON format.'),
  topCustomersBySpend: z.string().describe('Top 5 customers by spend in JSON format.'),
});
export type GenerateDataInsightsInput = z.infer<typeof GenerateDataInsightsInputSchema>;

const GenerateDataInsightsOutputSchema = z.object({
  insights: z.string().describe('The generated insights based on the data provided.'),
});
export type GenerateDataInsightsOutput = z.infer<typeof GenerateDataInsightsOutputSchema>;

export async function generateDataInsights(input: GenerateDataInsightsInput): Promise<GenerateDataInsightsOutput> {
  return generateDataInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDataInsightsPrompt',
  input: {schema: GenerateDataInsightsInputSchema},
  output: {schema: GenerateDataInsightsOutputSchema},
  prompt: `You are an expert data analyst specializing in identifying trends and anomalies in Shopify data.

You will use the following data to generate insights, identifying significant trends and anomalies, such as unusual customer purchase patterns.

Total Customers: {{{totalCustomers}}}
Total Orders: {{{totalOrders}}}
Total Revenue: {{{totalRevenue}}}
Orders By Date: {{{ordersByDate}}}
Top 5 Customers by Spend: {{{topCustomersBySpend}}}

Based on this data, provide a concise summary of key insights and potential issues that a business owner should be aware of.
`,
});

const generateDataInsightsFlow = ai.defineFlow(
  {
    name: 'generateDataInsightsFlow',
    inputSchema: GenerateDataInsightsInputSchema,
    outputSchema: GenerateDataInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
