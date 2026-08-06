import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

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
    weekday: "short",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function getPerson(booking: Booking) {
  return Array.isArray(booking.people)
    ? booking.people[0]
    : booking.people;
}

export default async function HomePage() {
  const supabase = await createClient();
  const nowDate = new Date();
  const nowIso = nowDate.toISOString();

  const { data, error } = await supabase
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
    .gte("end_at", nowIso)
    .order("start_at", { ascending: true });

  if (error) {
    console.error("Reservaties ophalen mislukt:", error);
  }

  const bookings: Booking[] = data ?? [];
  const nextBooking = bookings[0];
  const laterBookings = bookings.slice(1);

  const isPresent = nextBooking
    ? nowDate >= new Date(nextBooking.start_at) &&
      nowDate < new Date(nextBooking.end_at)
    : false;

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-slate-100 sm:p-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="text-sm font-medium uppercase tracking-wider text-slate-400">
            Vakantieplanning
          </p>

          <h1 className="text-4xl font-bold text-white">
            Chalet Omer
          </h1>

          <p className="mt-2 text-slate-300">
            Bekijk en beheer de verblijven in het vakantiehuis.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/personen"
              className="rounded-lg bg-slate-800 px-5 py-3 font-medium text-white transition hover:bg-slate-700"
            >
              Personen beheren
            </Link>

            <Link
              href="/reservaties"
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-500"
            >
              Reservaties beheren
            </Link>
            <Link
  href="/kalender"
  className="rounded-lg bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-500"
>
  Kalender bekijken
</Link>
          </div>
        </header>

        <section>
          <div className="mb-4">
            <h2 className="text-2xl font-semibold text-white">
              Eerstvolgende reservatie
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Verlopen reservaties verdwijnen automatisch uit dit overzicht.
            </p>
          </div>

          {!nextBooking ? (
            <div className="rounded-2xl border border-green-800 bg-green-950/50 p-6">
              <p className="font-semibold text-green-300">
                Chalet Omer is vrij
              </p>

              <p className="mt-1 text-sm text-green-400">
                Er zijn geen toekomstige reservaties.
              </p>
            </div>
          ) : (
            (() => {
              const person = getPerson(nextBooking);
              const name = person?.name ?? "Onbekende persoon";
              const color = person?.color ?? "#64748b";

              return (
                <article
                  className="rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-sm"
                  style={{
                    borderLeftColor: color,
                    borderLeftWidth: "6px",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-5 w-5 rounded-full border border-white/20"
                        style={{ backgroundColor: color }}
                      />

                      <h3 className="text-xl font-semibold text-white">
                        {name}
                      </h3>
                    </div>

                    {isPresent ? (
                      <span className="inline-flex rounded-full border border-green-800 bg-green-950 px-3 py-1 text-sm font-medium text-green-300">
                        Nu aanwezig
                      </span>
                    ) : (
                      <span className="inline-flex rounded-full border border-blue-800 bg-blue-950 px-3 py-1 text-sm font-medium text-blue-300">
                        Eerstvolgende reservatie
                      </span>
                    )}
                  </div>

                  <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <dt className="text-sm text-slate-400">
                        Vanaf
                      </dt>

                      <dd className="mt-1 font-medium text-slate-100">
                        {formatDateTime(nextBooking.start_at)}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-sm text-slate-400">
                        Tot en met
                      </dt>

                      <dd className="mt-1 font-medium text-slate-100">
                        {formatDateTime(nextBooking.end_at)}
                      </dd>
                    </div>
                  </dl>

                  {nextBooking.notes && (
                    <p className="mt-5 rounded-lg bg-slate-950 p-4 text-sm text-slate-300">
                      {nextBooking.notes}
                    </p>
                  )}
                </article>
              );
            })()
          )}
        </section>

        {laterBookings.length > 0 && (
          <section className="mt-10">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-white">
                Latere reservaties
              </h2>

              <span className="text-sm text-slate-400">
                {laterBookings.length} gepland
              </span>
            </div>

            <div className="space-y-3">
              {laterBookings.map((booking) => {
                const person = getPerson(booking);
                const name = person?.name ?? "Onbekende persoon";
                const color = person?.color ?? "#64748b";

                return (
                  <article
                    key={booking.id}
                    className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-1 h-4 w-4 shrink-0 rounded-full border border-white/20"
                        style={{ backgroundColor: color }}
                      />

                      <div>
                        <h3 className="font-semibold text-white">
                          {name}
                        </h3>

                        <p className="mt-1 text-sm text-slate-300">
                          {formatDateTime(booking.start_at)}
                        </p>

                        <p className="text-sm text-slate-400">
                          tot {formatDateTime(booking.end_at)}
                        </p>

                        {booking.notes && (
                          <p className="mt-2 text-sm text-slate-400">
                            {booking.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <Link
                      href="/reservaties"
                      className="text-sm font-medium text-blue-400 hover:text-blue-300"
                    >
                      Beheren →
                    </Link>
                    
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
