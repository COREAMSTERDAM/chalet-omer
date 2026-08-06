import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ScheduleCalendar from "./schedule-calendar";

export const dynamic = "force-dynamic";

export type CalendarBooking = {
  id: string;
  start_at: string;
  end_at: string;
  notes: string | null;
  people:
    | { id: string; name: string; color: string }
    | { id: string; name: string; color: string }[]
    | null;
};

export default async function KalenderPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("bookings")
    .select(`
      id,
      start_at,
      end_at,
      notes,
      people (
        id,
        name,
        color
      )
    `)
    .order("start_at", { ascending: true });

  if (error) {
    console.error("Kalender ophalen mislukt:", error);
  }

  const bookings: CalendarBooking[] = data ?? [];

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-slate-100 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6">
          <Link
            href="/"
            className="text-sm font-medium text-slate-400 transition hover:text-white"
          >
            ← Terug naar overzicht
          </Link>

          <h1 className="mt-3 text-3xl font-bold text-white">
            Kalender Chalet Omer
          </h1>

          <p className="mt-2 text-slate-300">
            Bekijk alle reservaties in maand- of weekweergave.
          </p>
        </header>

        <ScheduleCalendar bookings={bookings} />
      </div>
    </main>
  );
}
