import React from "react";
import Link from "next/link";

export default function Page() {
  return (
    <main className="p-4">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold">CashSttlement</h1>
        <nav className="space-x-2">
          <Link href="/pos" className="text-sm">POS</Link>
          <Link href="/users" className="text-sm">Users</Link>
        </nav>
      </header>

      <section>
        <h2 className="text-lg font-semibold mb-2">Get started</h2>
        <p className="mb-4">This scaffold uses the shared theme tokens and is mobile-first. Implement prioritized POS pages next.</p>
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
          <Link href="/pos" className="p-4 rounded-lg border bg-surface">Open POS</Link>
          <Link href="/pos/order" className="p-4 rounded-lg border bg-surface">Create Order</Link>
          <Link href="/pos/kot" className="p-4 rounded-lg border bg-surface">KOT</Link>
          <Link href="/pos/billing" className="p-4 rounded-lg border bg-surface">Billing</Link>
        </div>
      </section>
    </main>
  );
}
