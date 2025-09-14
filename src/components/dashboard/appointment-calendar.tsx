"use client";

import * as React from "react";
import { add, format } from "date-fns";
import type { Appointment } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { AddAppointmentDialog } from "./add-item-dialogs";

interface AppointmentCalendarProps {
  appointments: Appointment[];
  onAddAppointment: (newAppointment: Omit<Appointment, "id">) => void;
}

export function AppointmentCalendar({
  appointments,
  onAddAppointment,
}: AppointmentCalendarProps) {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  const appointmentsOnSelectedDay = React.useMemo(() => {
    if (!date) return [];
    return appointments.filter(
      (apt) => format(apt.date, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
    ).sort((a, b) => a.time.localeCompare(b.time));
  }, [date, appointments]);

  const appointmentDates = React.useMemo(
    () => appointments.map((apt) => apt.date),
    [appointments]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Appointments</CardTitle>
        <CardDescription>
          View and manage your upcoming appointments.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border"
          modifiers={{ booked: appointmentDates }}
          modifiersStyles={{
            booked: {
              border: "2px solid hsl(var(--primary))",
            },
          }}
        />
        {date && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-lg">
                {format(date, "MMMM d, yyyy")}
              </h3>
              <AddAppointmentDialog
                onAddAppointment={onAddAppointment}
                defaultDate={date}
              />
            </div>
            <div className="space-y-2">
              {appointmentsOnSelectedDay.length > 0 ? (
                appointmentsOnSelectedDay.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center gap-3 rounded-lg bg-muted/50 p-3"
                  >
                    <div className="w-12 text-center">
                      <p className="text-sm font-bold">{apt.time}</p>
                    </div>
                    <div className="h-full w-px bg-border" />
                    <p className="text-sm text-foreground">{apt.description}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No appointments for this day.
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
