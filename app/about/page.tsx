import type { Metadata } from "next";
import Card from "@/components/Card";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: "About PaisaTrack, a full-stack personal expense tracker.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="About PaisaTrack" subtitle="A full-stack personal expense tracker." />
      <Card>
        <p className="leading-relaxed text-soft">
          PaisaTrack is built with Next.js, React, TypeScript, Tailwind CSS, Prisma and MongoDB for CS4032 Web Programming.
          Every person has their own account and sees only their own expenses. Admins can manage users, categories and all expenses.
        </p>
        <ul className="mt-4 list-inside list-disc space-y-1 text-soft">
          <li>Register and log in with a hashed password</li>
          <li>Search, filter, sort and page through your expenses</li>
          <li>Weekly line chart, category donut chart and monthly budgets</li>
          <li>Role-based access: USER and ADMIN</li>
        </ul>
      </Card>
    </div>
  );
}
