"use client";
// Client Component: it needs useState (mobile menu) and usePathname (highlight the current page).
// The logged-in user comes in as a prop from the root layout (a Server Component).

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logoutAction } from "@/app/actions/auth";

interface NavbarProps {
  user: { name: string; role: "USER" | "ADMIN" } | null;
}

export default function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = user
    ? [
        { href: "/dashboard", label: "Dashboard" },
        { href: "/dashboard/expenses", label: "Expenses" },
        { href: "/dashboard/add", label: "Add expense" },
        { href: "/dashboard/categories", label: "Categories" },
        ...(user.role === "ADMIN" ? [{ href: "/admin", label: "Admin" }] : []),
        { href: "/about", label: "About" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/login", label: "Log in" },
        { href: "/register", label: "Register" },
      ];

  const isActive = (href: string) =>
    href === "/" || href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  const linkClass = (href: string) =>
    `block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
      isActive(href) ? "bg-accent text-espresso" : "text-soft hover:bg-panel-2 hover:text-cream"
    }`;

  const logout = (
    <form action={logoutAction}>
      <button className="w-full rounded-xl border border-edge px-4 py-2.5 text-left text-sm font-semibold text-soft hover:bg-panel-2 hover:text-cream">
        Log out
      </button>
    </form>
  );

  return (
    <>
      {/* Desktop: sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-edge bg-panel/80 p-5 backdrop-blur lg:flex">
        <Link href="/" className="mb-8 font-display text-2xl font-bold tracking-tight">
          Paisa<span className="text-accent">Track</span>
        </Link>
        <ul className="space-y-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        {user && (
          <div className="mt-auto space-y-3">
            <p className="text-sm text-soft">
              Signed in as <span className="font-semibold text-cream">{user.name}</span>
              {user.role === "ADMIN" && <span className="ml-2 rounded bg-accent/20 px-1.5 py-0.5 text-xs text-accent">Admin</span>}
            </p>
            {logout}
          </div>
        )}
      </aside>

      {/* Mobile and tablet: top bar */}
      <header className="sticky top-0 z-30 border-b border-edge bg-panel/90 backdrop-blur lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/" className="font-display text-xl font-bold tracking-tight">
            Paisa<span className="text-accent">Track</span>
          </Link>
          <button
            className="rounded-lg border border-edge px-3 py-1.5 text-sm font-semibold"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && (
          <ul className="space-y-1 px-4 pb-3" onClick={() => setOpen(false)}>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
            {user && <li>{logout}</li>}
          </ul>
        )}
      </header>
    </>
  );
}
