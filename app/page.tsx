export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-700">
            Vakantieplanning
          </p>

          <h1 className="text-4xl font-bold text-slate-900">
            Chalet Omer
          </h1>

          <p className="mt-3 text-slate-600">
            Bekijk en beheer wie wanneer in het chalet verblijft.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Planning
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                De agenda wordt in een volgende stap toegevoegd.
              </p>
            </div>

            <button
              type="button"
              className="rounded-lg bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800"
            >
              Nieuwe reservatie
            </button>
          </div>

          <div className="mt-6 rounded-xl bg-emerald-50 p-8 text-center text-emerald-800">
            Deze periode is vrij
          </div>
        </section>
      </div>
    </main>
  );
}