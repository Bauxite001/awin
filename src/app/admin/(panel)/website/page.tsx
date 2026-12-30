import { SettingsForm } from "@/components/admin/SettingsForm";
import { AdminTitle } from "@/components/admin/ui";
import demo from "@/content/demo.json";
import { hasSupabase } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Settings } from "@/lib/types";

export default async function WebsitePage() {
  if (!hasSupabase) return null;
  const { data, error } = await (await createServerSupabase()).from("site_settings").select("data").eq("id", 1).maybeSingle();
  if (error) throw new Error(`Could not read the website text: ${error.message}`);
  return (
    <>
      <AdminTitle title="Website text" />
      <SettingsForm settings={{ ...demo.settings, ...(data?.data ?? {}) } as Settings} />
    </>
  );
}
