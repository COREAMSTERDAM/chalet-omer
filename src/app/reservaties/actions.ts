"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addBooking(formData: FormData) {
  const personId = String(formData.get("person_id") ?? "");
  const startLocal = String(formData.get("start_at") ?? "");
  const endLocal = String(formData.get("end_at") ?? "");
  const notes = String(formData.get("notes") ?? "").trim();

  if (!personId) {
    throw new Error("Kies een persoon.");
  }

  if (!startLocal || !endLocal) {
    throw new Error("Vul een begin- en eindmoment in.");
  }

  const startAt = new Date(startLocal);
  const endAt = new Date(endLocal);

  if (
    Number.isNaN(startAt.getTime()) ||
    Number.isNaN(endAt.getTime())
  ) {
    throw new Error("De datum of tijd is ongeldig.");
  }

  if (endAt <= startAt) {
    throw new Error("Het eindmoment moet na het beginmoment liggen.");
  }

  const supabase = await createClient();

  const { error } = await supabase.from("bookings").insert({
    person_id: personId,
    start_at: startAt.toISOString(),
    end_at: endAt.toISOString(),
    notes: notes || null,
  });

  if (error) {
    console.error(error);

    if (
      error.code === "23P01" ||
      error.message.toLowerCase().includes("overlap")
    ) {
      throw new Error(
        "Deze periode overlapt met een bestaande reservatie."
      );
    }

    throw new Error("De reservatie kon niet worden opgeslagen.");
  }

  revalidatePath("/");
  revalidatePath("/reservaties");
}

export async function deleteBooking(formData: FormData) {
  const id = String(formData.get("id") ?? "");

  if (!id) {
    throw new Error("Reservatie ontbreekt.");
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("De reservatie kon niet worden verwijderd.");
  }

  revalidatePath("/");
  revalidatePath("/reservaties");
}
