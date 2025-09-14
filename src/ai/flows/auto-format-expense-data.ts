'use server';

/**
 * @fileOverview A flow that automatically formats expense data for optimal display.
 *
 * - autoFormatExpenseData - A function that formats expense data.
 * - AutoFormatExpenseDataInput - The input type for the autoFormatExpenseData function.
 * - AutoFormatExpenseDataOutput - The return type for the autoFormatExpenseData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutoFormatExpenseDataInputSchema = z.object({
  expenseData: z.string().describe('The raw expense data to be formatted.'),
  category: z.string().describe('The category of the expense data.'),
});
export type AutoFormatExpenseDataInput = z.infer<typeof AutoFormatExpenseDataInputSchema>;

const AutoFormatExpenseDataOutputSchema = z.object({
  formattedData: z.string().describe('The formatted expense data.'),
});
export type AutoFormatExpenseDataOutput = z.infer<typeof AutoFormatExpenseDataOutputSchema>;

export async function autoFormatExpenseData(
  input: AutoFormatExpenseDataInput
): Promise<AutoFormatExpenseDataOutput> {
  return autoFormatExpenseDataFlow(input);
}

const autoFormatExpenseDataPrompt = ai.definePrompt({
  name: 'autoFormatExpenseDataPrompt',
  input: {schema: AutoFormatExpenseDataInputSchema},
  output: {schema: AutoFormatExpenseDataOutputSchema},
  prompt: `You are an expert in data formatting and presentation. Given the expense data and its category, determine the best format and placement for the information to be displayed clearly and efficiently.

Expense Category: {{{category}}}
Expense Data: {{{expenseData}}}

Consider using bullet points, different fonts, or ordering the information in a specific way to enhance readability. Return the formatted data.`,
});

const autoFormatExpenseDataFlow = ai.defineFlow(
  {
    name: 'autoFormatExpenseDataFlow',
    inputSchema: AutoFormatExpenseDataInputSchema,
    outputSchema: AutoFormatExpenseDataOutputSchema,
  },
  async input => {
    const {output} = await autoFormatExpenseDataPrompt(input);
    return output!;
  }
);
