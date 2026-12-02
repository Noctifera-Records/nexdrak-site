"use server";

import { createServiceRoleClient } from "@/lib/supabase/service";

export async function getPublicMerch() {
  const supabase = createServiceRoleClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("merch")
    .select("*")
    .eq("is_available", true)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data;
}
