import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { addPerson, togglePerson } from "./actions";
import SubmitButton from "./submit-button";

type Person = {
  id: string;
  name: string;
  color: string;
  is_active: boolean;
};

export default async function PersonenPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("people")
    .select("id, name, color, is_active")
    .order("name");

  if (error) {
    console.error(error);
  }

  const people: Person[] = data ?? [];

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <Link
            href="/"
            className="text-sm font-medium text-slate-500 hover:text-slate-900"
          >
            ← Terug naar planning
          </Link>

          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            Personen beheren
          </h1>

          <p className="mt-2 text-slate-600">
            Voeg personen toe en geef iedere persoon een eigen kleur.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Nieuwe persoon
          </h2>

          <form
            action={addPerson}
            className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-end"
          >
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Naam
              </span>

              <input
                type="text"
                name="name"
                required
                minLength={2}
                placeholder="Bijvoorbeeld Familie Janssen"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-500"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Kleur
              </span>

              <input
                type="color"
                name="color"
                defaultValue="#3b82f6"
                className="h-12 w-20 cursor-pointer rounded-lg border border-slate-300 bg-white p-1"
              />
            </label>

            <SubmitButton />
          </form>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">
              Personen
            </h2>

            <span className="text-sm text-slate-500">
              {people.length} totaal
            </span>
          </div>

          {people.length === 0 ? (
            <div className="mt-5 rounded-xl bg-slate-100 p-6 text-slate-600">
              Er zijn nog geen personen toegevoegd.
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {people.map((person) => (
                <div
                  key={person.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-5 w-5 rounded-full border border-black/10"
                      style={{ backgroundColor: person.color }}
                    />

                    <div>
                      <p
                        className={`font-medium ${
                          person.is_active
                            ? "text-slate-900"
                            : "text-slate-400 line-through"
                        }`}
                      >
                        {person.name}
                      </p>

                      <p className="text-sm text-slate-500">
                        {person.is_active ? "Actief" : "Niet actief"}
                      </p>
                    </div>
                  </div>

                  <form action={togglePerson}>
                    <input type="hidden" name="id" value={person.id} />
                    <input
                      type="hidden"
                      name="is_active"
                      value={String(person.is_active)}
                    />

                    <button
                      type="submit"
                      className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                      {person.is_active ? "Deactiveren" : "Activeren"}
                    </button>
                  </form>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}