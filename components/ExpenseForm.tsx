"use client";
// Client Component: useActionState gives us the form's result (errors) and a "pending" flag.
// The actual saving happens in a Server Action on the server.

import { useActionState } from "react";
import type { FormState } from "@/lib/form-state";
import FormField, { inputClass } from "./FormField";

interface ExpenseFormProps {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  categories: { id: string; name: string }[];
  tags: { id: string; name: string }[];
  submitLabel: string;
  initial?: {
    id: string;
    title: string;
    amount: number;
    date: string; // YYYY-MM-DD
    categoryId: string;
    note: string;
    tagIds: string[];
  };
}

export default function ExpenseForm({ action, categories, tags, submitLabel, initial }: ExpenseFormProps) {
  const [state, formAction, pending] = useActionState(action, {});
  const errors = state.fieldErrors ?? {};
  const v = state.values ?? {};
  const str = (key: string, fallback: string | number | undefined) => String(v[key] ?? fallback ?? "");
  const selectedTags = (v.tagIds as string[] | undefined) ?? initial?.tagIds ?? [];

  return (
    <form action={formAction} className="space-y-5 rounded-2xl border border-edge bg-panel p-5 sm:p-6">
      {initial && <input type="hidden" name="id" value={initial.id} />}
      {state.error && (
        <p className="rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-sm text-red-300" role="alert">
          {state.error}
        </p>
      )}

      <FormField label="Title" htmlFor="title" error={errors.title}>
        <input id="title" name="title" defaultValue={str("title", initial?.title)} className={inputClass} />
      </FormField>

      <FormField label="Amount (Rs)" htmlFor="amount" error={errors.amount}>
        <input id="amount" name="amount" inputMode="numeric" defaultValue={str("amount", initial?.amount)} className={inputClass} />
      </FormField>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Category" htmlFor="categoryId" error={errors.categoryId}>
          <select id="categoryId" name="categoryId" defaultValue={str("categoryId", initial?.categoryId)} className={inputClass}>
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Date" htmlFor="date" error={errors.date}>
          <input id="date" name="date" type="date" defaultValue={str("date", initial?.date)} className={inputClass} />
        </FormField>
      </div>

      {tags.length > 0 && (
        <fieldset>
          <legend className="mb-1.5 text-sm font-semibold text-cream">Tags (optional)</legend>
          <div className="flex flex-wrap gap-3">
            {tags.map((t) => (
              <label key={t.id} className="flex items-center gap-2 text-sm text-soft">
                <input type="checkbox" name="tagIds" value={t.id} defaultChecked={selectedTags.includes(t.id)} className="accent-accent" />
                {t.name}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <FormField label="Note (optional)" htmlFor="note" error={errors.note}>
        <textarea id="note" name="note" rows={3} defaultValue={str("note", initial?.note)} className={inputClass} />
      </FormField>

      <button
        disabled={pending}
        className="rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-espresso hover:bg-accent-deep disabled:opacity-60"
      >
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
