"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addPerson(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const color = String(formData.get("color") ?? "#3b82f6");

  if (name.length < 2) {
    throw new Error("De naam moet minimaal 2 tekens bevatten.");
  }

  const supabase = await createClient();

  const { error } = await supabase.from("people").insert({
    name,
    color,
  });

  if (error) {
    console.error(error);
    throw new Error("De naam kon niet worden opgeslagen.");
  }

  revalidatePath("/personen");
}

export async function togglePerson(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const currentStatus = formData.get("is_active") === "true";

  if (!id) {
    throw new Error("Persoon ontbreekt.");
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("people")
    .update({
      is_active: !currentStatus,
    })
    .eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("De status kon niet worden aangepast.");
  }

  revalidatePath("/personen");
}

export async function deletePerson(formData: FormData) {
  const id = String(formData.get("id") ?? "");

  if (!id) {
    throw new Error("Persoon ontbreekt.");
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("people")
    .delete()
    .eq("id", id);

  if (error) {
    console.error(error);

    throw new Error(
      "De persoon kon niet worden verwijderd. Mogelijk bestaan er nog reservaties voor deze persoon."
    );
  }

  revalidatePath("/personen");
}