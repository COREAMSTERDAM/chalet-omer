import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { addBooking } from "./actions";
import SubmitButton from "./submit-button";
import DeleteBookingButton from "./delete-booking-button";

type Person = {
  id: string;
  name: string;
  color: string;
};

type Booking = {
  id: string;
  start_at: string;
  end_at: string;
  notes: string | null;
  people:
    | {
        name: string;
        color: string;
      }
    | {
        name: string;
        color: string;
      }[]
    | null;
};

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("nl-BE", {
    timeZone: "Europe/Brussels",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default async function ReservatiesPage() {
  const supabase = await createClient();

  const { data: peopleData, error: peopleError } = await supabase
    .from("people")
    .select("id, name, color")
    .eq("is_active", true)
    .order("name");

  const { data: bookingData, error: bookingError } = await supabase
    .from("bookings")
    .select(`
      id,
      start_at,
      end_at,
      notes,
      people (
        name,
        color
      )
    `)
    .order("start_at");

  if (peopleError) {
    console.error(peopleError);
  }

  if (bookingError) {
    console.error(bookingError);
  }

  const people: Person[] = peopleData ?? [];
  const bookings: Booking[] = bookingData ?? [];

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <Link
            href="/"
            className="text-sm font-medium text-slate-400 hover:text-white"
          >
            ← Terug naar planning
          </Link>

          <h1 className="mt-3 text-3xl font-bold text-slate-100">
            Reservaties beheren
          </h1>

          <p className="mt-2 text-slate-300">
            Plan wie wanneer in Chalet Omer verblijft.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-100">
            Nieuwe reservatie
          </h2>

          {people.length === 0 ? (
            <div className="mt-5 rounded-xl border border-amber-800 bg-amber-950/50 p-5 text-amber-300">
              Voeg eerst minstens één actieve persoon toe.
            </div>
          ) : (
            <form action={addBooking} className="mt-5 space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-300">
                    Persoon
                  </span>

                  <select
                    name="person_id"
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-slate-500"
                  >
                    <option value="" disabled>
                      Kies een persoon
                    </option>

                    {people.map((person) => (
                      <option key={person.id} value={person.id}>
                        {person.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-300">
                    Opmerking
                  </span>

                  <input
                    type="text"
                    name="notes"
                    placeholder="Optioneel"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-slate-500"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-300">
                    Vanaf
                  </span>

                  <input
                    type="datetime-local"
                    name="start_at"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-slate-500"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-300">
                    Tot en met
                  </span>

                  <input
                    type="datetime-local"
                    name="end_at"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-slate-500"
                  />
                </label>
              </div>

              <SubmitButton />
            </form>
          )}
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-100">
              Geplande verblijven
            </h2>

            <span className="text-sm text-slate-400">
              {bookings.length} totaal
            </span>
          </div>

          {bookings.length === 0 ? (
            <div className="mt-5 rounded-xl border border-green-800 bg-green-950/60 p-6 text-green-300">
              Er zijn nog geen reservaties. Chalet Omer is vrij.
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {bookings.map((booking) => {
                const relatedPerson = Array.isArray(booking.people)
                  ? booking.people[0]
                  : booking.people;

                const personName =
                  relatedPerson?.name ?? "Onbekende persoon";

                const personColor =
                  relatedPerson?.color ?? "#64748b";

                return (
                  <article
                    key={booking.id}
                    className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-950/50 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-1 h-5 w-5 shrink-0 rounded-full border border-black/10"
                        style={{ backgroundColor: personColor }}
                      />

                      <div>
                        <h3 className="font-semibold text-slate-100">
                          {personName}
                        </h3>

                        <p className="mt-1 text-sm text-slate-300">
                          {formatDateTime(booking.start_at)}
                          {" → "}
                          {formatDateTime(booking.end_at)}
                        </p>

                        {booking.notes && (
                          <p className="mt-2 text-sm text-slate-400">
                            {booking.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <DeleteBookingButton
                      id={booking.id}
                      name={personName}
                    />
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
