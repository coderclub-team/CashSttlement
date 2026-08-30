"use client";

import React from 'react';
import { Card } from '../../../../packages/ui/web/card';
import { Input } from '../../../../packages/ui/web/input';
import { Button } from '../../../../packages/ui/web/button';

export default function OrderPage() {
  return (
    <main className="p-4 max-w-screen-md mx-auto">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold">Create Order</h1>
      </header>

      <section className="space-y-3">
        <Card>
          <div className="flex flex-col gap-2">
            <label className="text-sm">Table Number</label>
            <Input placeholder="Table #" />
          </div>
        </Card>

        <Card>
          <div className="flex flex-col gap-2">
            <label className="text-sm">Item</label>
            <Input placeholder="Search menu item" />
          </div>
        </Card>

        <div className="flex gap-2">
          <Button variant="ghost">Add Item</Button>
          <Button variant="primary">Send KOT</Button>
        </div>
      </section>
    </main>
  );
}
