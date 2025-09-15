
'use server';

import { generateDataInsights } from '@/ai/flows/generate-data-insights';
import { getMockData } from '@/lib/mock-data';
import { z } from 'zod';

const insightsSchema = z.object({});

export async function getAIInsights(
  _prevState: {
    message: string;
    insights: string | null;
  },
  formData: FormData
) {
  try {
    const { totalCustomers, totalOrders, totalRevenue, ordersByDate, topCustomersBySpend } = getMockData();

    const result = await generateDataInsights({
      totalCustomers,
      totalOrders,
      totalRevenue,
      ordersByDate: JSON.stringify(ordersByDate),
      topCustomersBySpend: JSON.stringify(topCustomersBySpend),
    });

    return {
      message: 'success',
      insights: result.insights,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An unexpected error occurred. Please try again.',
      insights: null,
    };
  }
}
