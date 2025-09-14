"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Expense, Revenue } from "@/lib/types";
import { format, getMonth } from "date-fns";

interface ProfitChartProps {
  revenue: Revenue[];
  expenses: Expense[];
}

export function ProfitChart({ revenue, expenses }: ProfitChartProps) {
  const monthlyData = Array.from({ length: 12 }, (_, i) => ({
    name: format(new Date(0, i), "MMM"),
    revenue: 0,
    expenses: 0,
  }));

  revenue.forEach((item) => {
    const month = getMonth(item.date);
    monthlyData[month].revenue += item.amount;
  });

  expenses.forEach((item) => {
    const month = getMonth(item.date);
    monthlyData[month].expenses += item.amount;
  });

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Monthly Overview</CardTitle>
        <CardDescription>
          A summary of your revenue and expenses per month.
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[calc(100%-7rem)]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--background))",
                borderColor: "hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
              cursor={{ fill: "hsl(var(--muted))" }}
            />
            <Bar
              dataKey="revenue"
              fill="hsl(var(--chart-1))"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="expenses"
              fill="hsl(var(--chart-2))"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
