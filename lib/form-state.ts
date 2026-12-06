// The shape of what Server Actions send back to forms (used with useActionState).
export type FormState = {
  error?: string; // a message for the whole form
  fieldErrors?: Record<string, string>; // messages for single fields
  values?: Record<string, string | string[]>; // what the user typed, so we can show it again
  success?: string;
};

// Only allow redirects to pages inside our own site.
export function safeRedirect(url: FormDataEntryValue | null, fallback = "/dashboard"): string {
  return typeof url === "string" && url.startsWith("/") && !url.startsWith("//") ? url : fallback;
}

export function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}
