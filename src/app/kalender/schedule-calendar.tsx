"use client";

import "temporal-polyfill/global";
import "@schedule-x/theme-default/dist/index.css";

import { ScheduleXCalendar, useNextCalendarApp } from "@schedule-x/react";
import {
  createViewMonthAgenda,
  createViewMonthGrid,
  createViewWeek,
  viewMonthGrid,
} from "@schedule-x/calendar";

import type { CalendarBooking } from "./page";

type ScheduleCalendarProps = {
  bookings: CalendarBooking[];
};

function getPerson(booking: CalendarBooking) {
  return Array.isArray(booking.people)
    ? booking.people[0]
    : booking.people;
}

function getCalendarId(booking: CalendarBooking) {
  const person = getPerson(booking);
  return person ? `person-${person.id.replaceAll("-", "")}` : "onbekend";
}

function toBrusselsDateTime(value: string) {
  return Temporal.Instant.from(value).toZonedDateTimeISO("Europe/Brussels");
}

export default function ScheduleCalendar({
  bookings,
}: ScheduleCalendarProps) {
  const calendars = Object.fromEntries(
    bookings.map((booking) => {
      const person = getPerson(booking);
      const calendarId = getCalendarId(booking);
      const color = person?.color ?? "#64748b";

      return [
        calendarId,
        {
          colorName: calendarId.toLowerCase(),
          lightColors: {
            main: color,
            container: color,
            onContainer: "#ffffff",
          },
          darkColors: {
            main: color,
            container: color,
            onContainer: "#ffffff",
          },
        },
      ];
    })
  );

  const events = bookings.map((booking) => {
    const person = getPerson(booking);
    const name = person?.name ?? "Onbekende persoon";

    return {
      id: booking.id,
      title: booking.notes ? `${name} — ${booking.notes}` : name,
      start: toBrusselsDateTime(booking.start_at),
      end: toBrusselsDateTime(booking.end_at),
      calendarId: getCalendarId(booking),
      description: booking.notes ?? "",
      people: [name],
      _options: {
        disableDND: true,
        disableResize: true,
      },
    };
  });

  const calendar = useNextCalendarApp({
    locale: "nl-NL",
    timezone: "Europe/Brussels",
    firstDayOfWeek: 1,
    isDark: true,
    defaultView: viewMonthGrid.name,
    views: [
      createViewMonthGrid(),
      createViewMonthAgenda(),
      createViewWeek(),
    ],
    calendars,
    events,
  });

  return (
    <div className="sx-react-calendar-wrapper overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
      <ScheduleXCalendar calendarApp={calendar} />
    </div>
  );
}
