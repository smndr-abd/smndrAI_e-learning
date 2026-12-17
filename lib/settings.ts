import { createClient } from "@/lib/supabase/server";

// Shown at the top of the legal pages. Update it whenever you change them.
export const LEGAL_UPDATED = "21 November 2026";

export type SettingField = {
  key: string;
  label: string;
  hint: string;
  multiline?: boolean;
  default: string;
};

// Every editable setting. Add a line here and it appears in Admin > Settings.
export const SETTING_FIELDS: SettingField[] = [
  { key: "business_name", label: "Your name or business name", hint: "Shown on the About, Terms, Privacy and Refund pages.", default: "AI Engineer Academy" },
  { key: "contact_email", label: "Contact email", hint: "Where students and visitors can write to you.", default: "" },
  { key: "contact_telegram", label: "Telegram username (optional)", hint: "For example @yourname. Leave empty to hide it.", default: "" },
  { key: "payment_instructions", label: "Payment instructions", hint: "Shown on paid courses. Explain how to pay (bank transfer details, local payment, etc.).", multiline: true, default: "Payment details will appear here." },
  { key: "refund_days", label: "Refund window (days)", hint: "Use 0 for no refunds (except where the law requires them).", default: "7" },
  { key: "country", label: "Country you operate from (optional)", hint: "Used in the Terms for which country's law applies. Leave empty to skip that sentence.", default: "" },
  { key: "about_text", label: "About text", hint: "Shown on the About page. Separate paragraphs with a blank line.", multiline: true, default: "" },
];

// Reads the settings table (public read) and fills gaps with defaults.
export async function getSettings(): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const f of SETTING_FIELDS) out[f.key] = f.default;
  try {
    const supabase = createClient();
    const { data } = await supabase.from("site_settings").select("key, value");
    for (const row of data ?? []) {
      if (row.key in out && typeof row.value === "string" && row.value !== "") out[row.key] = row.value;
    }
  } catch {
    // table not created yet: defaults are fine
  }
  return out;
}

export function refundDays(settings: Record<string, string>) {
  const n = parseInt(settings.refund_days, 10);
  return Number.isFinite(n) && n >= 0 ? n : 7;
}

export function telegramUrl(handle: string) {
  const h = handle.trim().replace(/^https?:\/\/t\.me\//i, "").replace(/^@/, "");
  return h ? `https://t.me/${h}` : "";
}
