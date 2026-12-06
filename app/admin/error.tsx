"use client";
// Shown if something crashes. Users see a friendly message, never the stack trace.
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Card className="mx-auto mt-10 max-w-lg text-center">
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <p className="mb-6 mt-2 text-soft">Please try again. If the problem continues, come back later.</p>
      <Button onClick={reset}>Try again</Button>
    </Card>
  );
}
