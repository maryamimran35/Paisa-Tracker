"use client";
// Admin form to add a category. Client Component for useActionState (shows errors / success).

import { useActionState } from "react";
import type { FormState } from "@/lib/form-state";
import FormField, { inputClass } from "./FormField";

interface CategoryFormProps {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
}

export default function CategoryForm({ action }: CategoryFormProps) {
  const [state, formAction, pending] = useActionState(action, {});
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-4">
      {state.success && <p className="rounded-xl bg-accent/20 p-3 text-sm text-cream" role="status">{state.success}</p>}
      <FormField label="Name" htmlFor="name" error={errors.name}>
        <input id="name" name="name" className={inputClass} />
      </FormField>
      <FormField label="Colour" htmlFor="color" error={errors.color}>
        <input id="color" name="color" type="color" defaultValue="#f28c28" className="h-10 w-20 rounded-lg border border-edge bg-espresso" />
      </FormField>
      <button disabled={pending} className="rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-espresso hover:bg-accent-deep disabled:opacity-60">
        {pending ? "Adding..." : "Add category"}
      </button>
    </form>
  );
}
