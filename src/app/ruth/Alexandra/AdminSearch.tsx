'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminSearch({ defaultValue = '', region = '' }: { defaultValue?: string; region?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);
  const [pending, startTransition] = useTransition();
  const first = useRef(true);

  useEffect(() => { setValue(defaultValue); }, [defaultValue]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = setTimeout(() => {
      const params = new URLSearchParams();
      if (value.trim()) params.set('q', value.trim());
      if (region) params.set('region', region);
      params.set('page', '1');
      startTransition(() => {
        router.replace(`/ruth/Alexandra?${params.toString()}`, { scroll: false });
      });
    }, 350);
    return () => clearTimeout(t);
  }, [value, region, router]);

  return (
    <div className="relative">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 text-sm pointer-events-none">⌕</span>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Buscar nombre, RUT, correo, celular, orden..."
        className="h-10 w- md:w- rounded-full bg-white text-zinc-900 placeholder:text-zinc-400 text- font-bold pl-9 pr-9 outline-none border border-transparent focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 transition shadow-sm"
      />
      {value ? (
        <button type="button" onClick={() => setValue('')} className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 grid place-items-center rounded-full bg-zinc-100 text-zinc-500 hover:bg-zinc-200 text-xs font-black" aria-label="Limpiar búsqueda">×</button>
      ) : null}
      {pending && <span className="absolute -bottom-4 right-3 text- font-black text-yellow-400">buscando...</span>}
    </div>
  );
}