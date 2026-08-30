"use client";

import React from 'react';
import { Card } from '../../../packages/ui/web/card';
import { Button } from '../../../packages/ui/web/button';

const TABLES = Array.from({ length: 12 }).map((_, i) => ({
  id: String(i + 1),
  number: i + 1,
  status: i % 3 === 0 ? 'AVAILABLE' : i % 3 === 1 ? 'OCCUPIED' : 'SETTLED',
}));

export default function POSPage() {
  return (
    <main className="p-4 max-w-screen-md mx-auto">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold">POS — Table Grid</h1>
        <div className="flex items-center gap-2">
          <Button variant="ghost">New Order</Button>
          <Button variant="primary">Day End</Button>
        </div>
      </header>

      <section className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {TABLES.map((t) => (
          <Card key={t.id} className={`p-3 ${t.status === 'AVAILABLE' ? 'bg-card' : t.status === 'OCCUPIED' ? 'bg-amber-400' : 'bg-emerald-400'}`}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Table</div>
                <div className="text-2xl font-semibold">#{t.number}</div>
              </div>
              <div>
                <div className="text-xs font-medium">{t.status}</div>
              </div>
            </div>
          </Card>
        ))}
      </section>
    </main>
  );
}
