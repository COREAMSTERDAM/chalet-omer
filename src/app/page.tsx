import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="text-sm font-medium uppercase tracking-wider text-slate-500">
            Vakantieplanning
          </p>

          <h1 className="text-4xl font-bold text-slate-900">
            Chalet Omer
          </h1>

          <p className="mt-2 text-slate-600">
            Bekijk en beheer de verblijven in het vakantiehuis.
          </p>

          <Link
            href="/personen"
            className="mt-5 inline-block rounded-lg bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-700"
          >
            Personen beheren
          </Link>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Planning
          </h2>

          <div className="mt-4 rounded-xl bg-green-100 p-6 text-green-900">
            Vrij
          </div>
        </section>
      </div>
    </main>
  );
}