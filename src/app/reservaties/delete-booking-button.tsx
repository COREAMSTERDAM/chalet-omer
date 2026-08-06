"use client";

import { deleteBooking } from "./actions";

type DeleteBookingButtonProps = {
  id: string;
  name: string;
};

export default function DeleteBookingButton({
  id,
  name,
}: DeleteBookingButtonProps) {
  function confirmDelete(event: React.FormEvent<HTMLFormElement>) {
    const confirmed = window.confirm(
      `Reservatie van "${name}" definitief verwijderen?`
    );

    if (!confirmed) {
      event.preventDefault();
    }
  }

  return (
    <form action={deleteBooking} onSubmit={confirmDelete}>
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
