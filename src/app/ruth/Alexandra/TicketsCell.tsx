'use client';

import { useState } from 'react';

export default function TicketsCell({ tickets = [] }: { tickets: string[] }) {
  const [open, setOpen] = useState(false);
  const LIMITE = 12;
  const visibles = open ? tickets : tickets.slice(0, LIMITE);
  const restantes = tickets.length - LIMITE;

  if (!tickets.length) return <span className="text-zinc-600 font-bold">—</span>;

  return (
    <div className="flex flex-wrap gap-1">
      {visibles.map((t) => (
        <span
          key={t}
          title={t}
          className="inline-flex items-center h-6 px-2 rounded-md bg-yellow-400/10 border border-yellow-400/25 text-yellow-100 text- font-black tracking-tight hover:bg-yellow-400 hover:text-black transition-colors whitespace-nowrap cursor-default"
        >
          <span><span className="text-red-400">BM</span>{t.replace(/^BM/i, '')}</span>
        </span>
      ))}
      {restantes > 0 && (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex items-center h-6 px-2.5 rounded-md bg-red-600 text-white text- font-black tracking-wide hover:bg-red-500 transition-colors whitespace-nowrap"
        >
          {open ? 'VER MENOS ↑' : `+${restantes} MÁS ↓`}
        </button>
      )}
    </div>
  );
}