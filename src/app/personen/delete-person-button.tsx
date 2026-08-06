"use client";

import { deletePerson } from "./actions";

type DeletePersonButtonProps = {
  id: string;
  name: string;
};

export default function DeletePersonButton({
  id,
  name,
}: DeletePersonButtonProps) {
  function confirmDelete(event: React.FormEvent<HTMLFormElement>) {
    const confirmed = window.confirm(
      `Weet je zeker dat je "${name}" definitief wilt verwijderen?`
    );

    if (!confirmed) {
      event.preventDefault();
    }
  }

  return (
    <form action={deletePerson} onSubmit={confirmDelete}>
      <input type="hidden" name="id" value={id} />

      <button
        type="submit"
        className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
      >
        Verwijderen
      </button>
    </form>
  );
}