"use client";
// Client Component: useState opens and closes the confirmation modal.
// Confirming submits a form to a Server Action, which checks ownership on the server.

import { useState } from "react";
import { deleteExpenseAction } from "@/app/actions/expenses";
import Button from "./Button";
import Modal from "./Modal";

interface DeleteExpenseButtonProps {
  expenseId: string;
  redirectTo?: string;
}

export default function DeleteExpenseButton({ expenseId, redirectTo = "/dashboard/expenses" }: DeleteExpenseButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete
      </Button>
      <Modal open={open} title="Delete this expense?" onClose={() => setOpen(false)}>
        <p className="mb-4 text-sm text-soft">This removes it from your totals. It cannot be undone.</p>
        <form action={deleteExpenseAction} className="flex justify-end gap-3">
          <input type="hidden" name="id" value={expenseId} />
          <input type="hidden" name="redirectTo" value={redirectTo} />
          <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button type="submit" variant="danger">
            Delete expense
          </Button>
        </form>
      </Modal>
    </>
  );
}
