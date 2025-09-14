"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import type { Appointment, Expense, Revenue } from "@/lib/types";
import {
  addDays,
  startOfToday,
} from "date-fns";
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

  const today = startOfToday();
  const [revenue, setRevenue] = React.useState<Revenue[]>([
    {
      id: "rev1",
      source: "Web Design Gig",
      amount: 3500,
      date: addDays(today, -15),
    },
    {
      id: "rev2",
      source: "Logo Design",
      amount: 1200,
      date: addDays(today, -5),
    },
    {
      id: "rev3",
      source: "Consulting",
      amount: 750,
      date: addDays(today, -2),
    },
  ]);
  const [expenses, setExpenses] = React.useState<Expense[]>([
    {
      id: "exp1",
      description: "Figma Subscription",
      amount: 15,
      category: "Software",
      date: addDays(today, -20),
    },
    {
      id: "exp2",
      description: "New MacBook Pro",
      amount: 2499,
      category: "Hardware",
      date: addDays(today, -10),
    },
    {
      id: "exp3",
      description: "WeWork Hotdesk",
      amount: 350,
      category: "Rent",
      date: addDays(today, -1),
    },
  ]);
  const [appointments, setAppointments] = React.useState<Appointment[]>([
    {
      id: "apt1",
      date: today,
      time: "10:00",
      description: "Kick-off meeting with Acme Inc.",
    },
    {
      id: "apt2",
      date: addDays(today, 2),
      time: "14:30",
      description: "Design review for Project Phoenix",
    },
     {
      id: "apt3",
      date: addDays(today, 2),
      time: "16:00",
      description: "Follow-up with John Doe",
    },
  ]);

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
