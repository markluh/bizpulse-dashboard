"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import type { Appointment, Expense, Revenue } from "@/lib/types";
import { MainHeader } from "@/components/header";
import {
  AddAppointmentDialog,
  AddExpenseDialog,
  AddRevenueDialog,
} from "@/components/dashboard/add-item-dialogs";
import { AppointmentCalendar } from "@/components/dashboard/appointment-calendar";
import { ProfitChart } from "@/components/dashboard/profit-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { StatCard } from "@/components/dashboard/stat-card";
import { DollarSign, TrendingDown, TrendingUp } from "lucide-react";
import Loading from "./loading";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const [revenue, setRevenue] = React.useState<Revenue[]>([]);
  const [expenses, setExpenses] = React.useState<Expense[]>([]);
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);

  const totalRevenue = React.useMemo(
    () => revenue.reduce((sum, item) => sum + item.amount, 0),
    [revenue]
  );
  const totalExpenses = React.useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses]
  );
  const profit = totalRevenue - totalExpenses;

  const handleAddRevenue = (newRevenue: Omit<Revenue, "id" | "date">) => {
    setRevenue((prev) => [
      ...prev,
      { ...newRevenue, id: `rev${prev.length + 1}`, date: new Date() },
    ]);
  };

  const handleAddExpense = (newExpense: Omit<Expense, "id" | "date">) => {
    setExpenses((prev) => [
      ...prev,
      { ...newExpense, id: `exp${prev.length + 1}`, date: new Date() },
    ]);
  };

  const handleAddAppointment = (newAppointment: Omit<Appointment, "id">) => {
    setAppointments((prev) => [
      ...prev,
      { ...newAppointment, id: `apt${prev.length + 1}` },
    ]);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };
  
  if (loading || !user) {
    return <Loading />;
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <MainHeader>
        <AddRevenueDialog onAddRevenue={handleAddRevenue} />
        <AddExpenseDialog onAddExpense={handleAddExpense} />
        <AddAppointmentDialog />
      </MainHeader>
      <main className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="Total Revenue"
            value={formatCurrency(totalRevenue)}
            icon={<TrendingUp className="h-5 w-5 text-muted-foreground" />}
          />
          <StatCard
            title="Total Expenses"
            value={formatCurrency(totalExpenses)}
            icon={<TrendingDown className="h-5 w-5 text-muted-foreground" />}
          />
          <StatCard
            title="Profit"
            value={formatCurrency(profit)}
            icon={<DollarSign className="h-5 w-5 text-muted-foreground" />}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <ProfitChart revenue={revenue} expenses={expenses} />
          </div>
          <div className="flex flex-col gap-4">
            <AppointmentCalendar
              appointments={appointments}
              onAddAppointment={handleAddAppointment}
            />
            <RecentActivity revenue={revenue} expenses={expenses} />
          </div>
        </div>
      </main>
    </div>
  );
}
