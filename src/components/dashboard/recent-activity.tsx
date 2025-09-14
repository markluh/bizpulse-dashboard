import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Expense, Revenue } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";
import { AIFormattedText } from "./ai-formatted-text";
import { TrendingDown, TrendingUp } from "lucide-react";

interface RecentActivityProps {
  revenue: Revenue[];
  expenses: Expense[];
}

export function RecentActivity({ revenue, expenses }: RecentActivityProps) {
  const combinedActivity = [
    ...revenue.map((r) => ({ ...r, type: "revenue" as const })),
    ...expenses.map((e) => ({ ...e, type: "expense" as const })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          A log of your most recent transactions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64">
          <div className="space-y-4">
            {combinedActivity.map((item) => (
              <div key={item.id} className="flex items-start gap-4">
                <div
                  className={`mt-1 flex h-8 w-8 items-center justify-center rounded-full ${
                    item.type === "revenue"
                      ? "bg-green-100 dark:bg-green-900/50"
                      : "bg-red-100 dark:bg-red-900/50"
                  }`}
                >
                  {item.type === "revenue" ? (
                    <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600 dark:text-red-400" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm">
                      {item.type === "revenue" ? item.source : item.description}
                    </p>
                    <p
                      className={`text-sm font-bold ${
                        item.type === "revenue"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {item.type === "revenue" ? "+" : "-"}
                      {formatCurrency(item.amount)}
                    </p>
                  </div>
                  {item.type === "expense" ? (
                     <AIFormattedText text={item.description} category={item.category} />
                  ): (
                     <p className="text-sm text-muted-foreground">{item.source}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDistanceToNow(item.date, { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
