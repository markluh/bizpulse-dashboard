"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Calendar as CalendarIcon,
  CircleDollarSign,
  Plus,
  Receipt,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import type { Appointment, Expense, Revenue } from "@/lib/types";
import { useDebounce } from "@/hooks/use-debounce";
import { suggestExpenseCategories } from "@/ai/flows/suggest-expense-categories";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import { format } from "date-fns";
import { Textarea } from "../ui/textarea";

// Revenue Dialog
const revenueFormSchema = z.object({
  source: z.string().min(2, "Source must be at least 2 characters."),
  amount: z.coerce.number().positive("Amount must be a positive number."),
});

export function AddRevenueDialog({
  onAddRevenue,
}: {
  onAddRevenue: (newRevenue: Omit<Revenue, "id" | "date">) => void;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toast } = useToast();
  const form = useForm<z.infer<typeof revenueFormSchema>>({
    resolver: zodResolver(revenueFormSchema),
    defaultValues: { source: "", amount: 0 },
  });

  function onSubmit(values: z.infer<typeof revenueFormSchema>) {
    onAddRevenue(values);
    toast({
      title: "Revenue Added",
      description: `${values.source} for $${values.amount} has been added.`,
    });
    form.reset();
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" /> Add Revenue
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CircleDollarSign className="h-5 w-5 text-primary" /> Add Revenue
          </DialogTitle>
          <DialogDescription>
            Enter the details of your new revenue stream.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="source"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Source</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Project Alpha" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 1500" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Add Revenue</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

// Expense Dialog
const expenseFormSchema = z.object({
  description: z.string().min(2, "Description must be at least 2 characters."),
  amount: z.coerce.number().positive("Amount must be a positive number."),
  category: z.string().min(2, "Category is required."),
});

export function AddExpenseDialog({
  onAddExpense,
}: {
  onAddExpense: (newExpense: Omit<Expense, "id" | "date">) => void;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toast } = useToast();
  const form = useForm<z.infer<typeof expenseFormSchema>>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: { description: "", amount: 0, category: "" },
  });

  const description = form.watch("description");
  const debouncedDescription = useDebounce(description, 500);
  const [suggestedCategories, setSuggestedCategories] = React.useState<
    string[]
  >([]);
  const [isSuggesting, setIsSuggesting] = React.useState(false);

  React.useEffect(() => {
    if (debouncedDescription) {
      setIsSuggesting(true);
      suggestExpenseCategories({ expenseDescription: debouncedDescription })
        .then((result) => setSuggestedCategories(result.suggestedCategories))
        .catch(() => setSuggestedCategories([]))
        .finally(() => setIsSuggesting(false));
    } else {
      setSuggestedCategories([]);
    }
  }, [debouncedDescription]);

  function onSubmit(values: z.infer<typeof expenseFormSchema>) {
    onAddExpense(values);
    toast({
      title: "Expense Added",
      description: `${values.description} for $${values.amount} has been added.`,
    });
    form.reset();
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Plus className="mr-2 h-4 w-4" /> Add Expense
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-primary" /> Add Expense
          </DialogTitle>
          <DialogDescription>
            Enter the details of your new expense.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Office Supplies" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 75.50" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Software" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            { (isSuggesting || suggestedCategories.length > 0) &&
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Suggestions</p>
                <div className="flex flex-wrap gap-2">
                  {isSuggesting && <Loader2 className="h-5 w-5 animate-spin" />}
                  {suggestedCategories.map((cat) => (
                    <Button
                      key={cat}
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => form.setValue("category", cat, { shouldValidate: true })}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>
              </div>
            }
            <DialogFooter>
              <Button type="submit">Add Expense</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

// Appointment Dialog
const appointmentFormSchema = z.object({
  date: z.date({ required_error: "A date is required." }),
  time: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format (HH:MM)."),
  description: z.string().min(3, "Description is required."),
});

export function AddAppointmentDialog({
  onAddAppointment,
  defaultDate,
}: {
  onAddAppointment?: (newAppointment: Omit<Appointment, "id">) => void;
  defaultDate?: Date;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toast } = useToast();
  const form = useForm<z.infer<typeof appointmentFormSchema>>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: {
      date: defaultDate ?? new Date(),
      time: "",
      description: "",
    },
  });

  React.useEffect(() => {
    if (defaultDate) {
      form.setValue("date", defaultDate);
    }
  }, [defaultDate, form]);

  function onSubmit(values: z.infer<typeof appointmentFormSchema>) {
    if (onAddAppointment) {
      onAddAppointment(values);
      toast({
        title: "Appointment Added",
        description: `Appointment on ${format(values.date, "PPP")} at ${
          values.time
        } has been added.`,
      });
      form.reset({ date: defaultDate ?? new Date(), time: "", description: "" });
      setIsOpen(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {onAddAppointment ? (
          <Button size="sm" className="h-8">
            <Plus className="mr-2 h-4 w-4" /> Add
          </Button>
        ) : (
          <Button size="sm" variant="default">
            <Plus className="mr-2 h-4 w-4" /> Add Appointment
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Appointment</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="time"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Time</FormLabel>
                  <FormControl>
                    <Input type="time" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Client meeting" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Add Appointment</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
