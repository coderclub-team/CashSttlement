"use client";

import React from 'react';
import { Card } from '../../../../packages/ui/web/card';
import { Button } from '../../../../packages/ui/web/button';

const KOTS = Array.from({ length: 6 }).map((_, i) => ({
  id: String(1001 + i),
  tableNumber: (i % 5) + 1,
  status: i % 3 === 0 ? 'SENT' : i % 3 === 1 ? 'IN_PROGRESS' : 'COMPLETED',
  items: [
    { name: 'Butter Chicken', qty: 2 },
    { name: 'Naan', qty: 3 },
  ],
}));

export default function KOTPage() {
  return (
    <main className="p-4 max-w-screen-md mx-auto">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold">KOTs</h1>
        <div className="flex items-center gap-2">
          <Button variant="ghost">Filter</Button>
          <Button variant="primary">New KOT</Button>
        </div>
      </header>

      <section className="space-y-3">
        {KOTS.map((kot) => (
          <Card key={kot.id} className="p-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-muted-foreground">KOT #{kot.id}</div>
                <div className="text-lg font-semibold">Table #{kot.tableNumber}</div>
                <div className="text-sm text-muted-foreground mt-1">{kot.items.map((it) => `${it.qty} x ${it.name}`).join(', ')}</div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="text-sm font-medium">{kot.status}</div>
                <Button variant="ghost">View</Button>
              </div>
            </div>
          </Card>
        ))}
      </section>
    </main>
  );
}
