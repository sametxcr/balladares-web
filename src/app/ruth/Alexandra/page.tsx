import { pool } from '@/lib/db';
import Link from 'next/link';
import { cookies } from 'next/headers';
import LoginAdmin from './LoginAdmin';
import AdminSearch from './AdminSearch';
import RegionFilter from './RegionFilter';
import TicketsCell from './TicketsCell';
import ExportButton from './ExportButton';
import Charts from './Charts';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function edadEstimadaPorRut(rut: string | null) {
  if (!rut) return null;
  const num = parseInt(rut.replace(/[^0-9]/g, '').slice(0, -1) || '0');
  if (!num) return null;
  if (num < 8000000) return 58;
  if (num < 12000000) return 48;
  if (num < 16000000) return 38;
  if (num < 19000000) return 30;
  if (num < 22000000) return 24;
  return 20;
}

function formatUbicacion(region: string, ciudad: string, comuna: string) {
  const r = (region || '').trim();
  const c = (ciudad || '').trim();
  const co = (comuna || '').trim();
  const ciudadComuna = c && co && c.toLowerCase() !== co.toLowerCase() ? `${c} / ${co}` : (c || co);
  return { region: r || 'SIN REGIÓN', ciudadComuna };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string, page?: string, region?: string }> }) {
  const cookieStore = await cookies();
  const auth = cookieStore.get('admin_auth')?.value;
  if (auth !== process.env.ADMIN_SECRET) return <LoginAdmin />;

  const params = await searchParams;
  const q = (params.q || '').trim();
  const regionFilter = (params.region || '').trim();
  const page = Math.max(1, parseInt(params.page || '1'));
  const LIMIT = 100;
  const OFFSET = (page - 1) * LIMIT;

  const whereMain = `WHERE ($1='' OR o.nombre ILIKE '%'||$1||'%' OR o.rut ILIKE '%'||$1||'%' OR o.email ILIKE '%'||$1||'%' OR o.celular ILIKE '%'||$1||'%' OR o.order_code ILIKE '%'||$1||'%')
    AND ($4='' OR o.region ILIKE $4)`;

  const whereCount = `WHERE ($1='' OR o.nombre ILIKE '%'||$1||'%' OR o.rut ILIKE '%'||$1||'%' OR o.email ILIKE '%'||$1||'%' OR o.celular ILIKE '%'||$1||'%' OR o.order_code ILIKE '%'||$1||'%')
    AND ($2='' OR o.region ILIKE $2)`;

  const [{ rows }, { rows: countRows }, { rows: statsRows }, { rows: regiones }, { rows: porDia }, { rows: porRegion }, { rows: porComuna }, { rows: topCompradores }, { rows: porPack }, { rows: porHora }, { rows: hoyRows }, { rows: todosRut }] = await Promise.all([
    pool.query(`
      SELECT o.id, o.order_code, o.nombre, o.rut, o.celular, o.email, o.qty, o.region, o.ciudad, o.comuna, o.direccion, o.created_at, o.status,
      COUNT(t.id) as total_tickets, STRING_AGG(t.ticket_code, ',' ORDER BY t.ticket_code) as tickets
      FROM orders o LEFT JOIN tickets t ON t.order_id=o.id
      ${whereMain}
      GROUP BY o.id ORDER BY o.created_at DESC LIMIT $2 OFFSET $3
    `, [q, LIMIT, OFFSET, regionFilter]),
    pool.query(`SELECT COUNT(*) FROM orders o ${whereCount}`, [q, regionFilter]),
    pool.query(`
      SELECT COUNT(*)::int as paid_orders, COALESCE(SUM(o.qty),0)::int as paid_tickets,
      COALESCE(SUM(CASE WHEN o.pack_id ILIKE '%4%' THEN (o.qty::float / 4 * 10000) ELSE o.qty::float * 3000 END),0)::int as total_money
      FROM orders o WHERE LOWER(o.status) = 'paid'
    `),
    pool.query(`SELECT DISTINCT region FROM orders WHERE region IS NOT NULL AND region <> '' ORDER BY region ASC`),
    pool.query(`
      SELECT DATE(created_at) as dia, COUNT(*)::int as ordenes, COALESCE(SUM(qty),0)::int as tickets
      FROM orders WHERE created_at >= NOW() - INTERVAL '30 days'
      GROUP BY DATE(created_at) ORDER BY dia ASC
    `),
    pool.query(`
      SELECT COALESCE(NULLIF(region,''),'SIN REGIÓN') as region, COUNT(*)::int as ordenes, COALESCE(SUM(qty),0)::int as tickets
      FROM orders GROUP BY region ORDER BY tickets DESC LIMIT 10
    `),
    pool.query(`
      SELECT COALESCE(NULLIF(comuna,''),NULLIF(ciudad,''),'SIN COMUNA') as comuna,
      COALESCE(NULLIF(region,''),'SIN REGIÓN') as region,
      COUNT(*)::int as ordenes, COALESCE(SUM(qty),0)::int as tickets
      FROM orders WHERE LOWER(status)='paid'
      GROUP BY 1, 2 ORDER BY tickets DESC LIMIT 10
    `),
    pool.query(`
      SELECT MAX(nombre) as nombre, rut, MAX(region) as region, MAX(comuna) as comuna,
      COUNT(*)::int as ordenes, COALESCE(SUM(qty),0)::int as tickets
      FROM orders WHERE LOWER(status)='paid' AND rut IS NOT NULL AND rut<>''
      GROUP BY rut ORDER BY tickets DESC, ordenes DESC LIMIT 10
    `),
    pool.query(`
      SELECT qty, COUNT(*)::int as ordenes, COALESCE(SUM(qty),0)::int as tickets
      FROM orders WHERE LOWER(status)='paid'
      GROUP BY qty ORDER BY qty ASC
    `),
    pool.query(`
      SELECT EXTRACT(HOUR FROM created_at AT TIME ZONE 'America/Santiago')::int as hora,
      COUNT(*)::int as ordenes, COALESCE(SUM(qty),0)::int as tickets
      FROM orders WHERE LOWER(status)='paid'
      GROUP BY hora ORDER BY hora ASC
    `),
    pool.query(`
      SELECT
      COUNT(*) FILTER (WHERE (created_at AT TIME ZONE 'America/Santiago')::date = (NOW() AT TIME ZONE 'America/Santiago')::date)::int as ordenes_hoy,
      COALESCE(SUM(qty) FILTER (WHERE (created_at AT TIME ZONE 'America/Santiago')::date = (NOW() AT TIME ZONE 'America/Santiago')::date),0)::int as tickets_hoy,
      COUNT(*) FILTER (WHERE (created_at AT TIME ZONE 'America/Santiago')::date = (NOW() AT TIME ZONE 'America/Santiago')::date - 1)::int as ordenes_ayer,
      COALESCE(SUM(qty) FILTER (WHERE (created_at AT TIME ZONE 'America/Santiago')::date = (NOW() AT TIME ZONE 'America/Santiago')::date - 1),0)::int as tickets_ayer,
      COUNT(*)::int as total_ordenes
      FROM orders WHERE LOWER(status)='paid'
    `),
    pool.query(`SELECT rut FROM orders WHERE LOWER(status)='paid' AND rut IS NOT NULL AND rut<>''`),
  ]);

  const total = parseInt(countRows[0].count);
  const totalPages = Math.ceil(total / LIMIT);
  const stats = statsRows[0];
  const hoy = hoyRows[0] || {};
  const ticketPromedio = stats.paid_orders ? (stats.paid_tickets / stats.paid_orders) : 0;
  const plataPromedio = stats.paid_orders ? Math.round(stats.total_money / stats.paid_orders) : 0;
  const mejorDia = [...porDia].sort((a:any,b:any)=>b.tickets-a.tickets)[0];
  const maxComuna = Math.max(1, ...porComuna.map((x:any)=>x.tickets));
  const maxComprador = Math.max(1, ...topCompradores.map((x:any)=>x.tickets));
  const maxPack = Math.max(1, ...porPack.map((x:any)=>x.ordenes));
  const maxHora = Math.max(1, ...porHora.map((x:any)=>x.tickets));
  const clp = (n:number) => '$' + Number(n||0).toLocaleString('es-CL');
  const rangosEdad = [
    { label:'18-24', min:0, max:24 }, { label:'25-32', min:25, max:32 },
    { label:'33-42', min:33, max:42 }, { label:'43-52', min:43, max:52 },
    { label:'53+', min:53, max:99 },
  ].map(r => ({ ...r, total: todosRut.filter((x:any)=>{ const e = edadEstimadaPorRut(x.rut); return e !== null && e >= r.min && e <= r.max; }).length }));
  const maxEdad = Math.max(1, ...rangosEdad.map(x=>x.total));
  const buildUrl = (p: number) => `/ruth/Alexandra?q=${encodeURIComponent(q)}&region=${encodeURIComponent(regionFilter)}&page=${p}`;

  const card = "relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-[#141414] to-black p-5 shadow-[0_20px_60px_rgba(0,0,0,.7)]";
  const titulo = "font-black italic tracking-tight text-base -skew-x-6 flex items-center gap-2";
  const barra = "h-2.5 rounded-full bg-white/5 border border-white/5 overflow-hidden shadow-inner";

  return (
    <div className="min-h-screen text-white font-mono bg-[#050505] bg-[radial-gradient(900px_500px_at_10%_-10%,rgba(225,6,0,.35),transparent_60%),radial-gradient(800px_500px_at_95%_0%,rgba(255,208,0,.18),transparent_55%),radial-gradient(700px_600px_at_50%_110%,rgba(225,6,0,.15),transparent_60%)]">

      {/* HEADER PANEL BALLADARES MOTORS */}
      <div className="sticky top-0 z-20 shadow-[0_14px_50px_rgba(0,0,0,.85)]">
        <div className="h-1 bg-gradient-to-r from-[#E10600] via-[#FFD000] to-[#E10600]" />
        <div className="relative overflow-hidden bg-[linear-gradient(100deg,#0a0a0a_0%,#160505_38%,#0a0a0a_62%,#171200_100%)] backdrop-blur-xl">
          <div className="absolute -right-10 -top-16 text- leading-none font-black italic text-white/[0.04] select-none pointer-events-none -skew-x-12">BM</div>
          <div className="absolute left-0 bottom-0 h-24 w-72 bg-red-600/20 blur-3xl rounded-full pointer-events-none" />
          <div className="absolute right-40 top-0 h-24 w-72 bg-yellow-400/10 blur-3xl rounded-full pointer-events-none" />
          <div className="relative max-w- mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <div className="flex items-center gap-4 min-w-0">
              <Link href="/" className="flex items-center gap-4 shrink-0 group">
                <img src="/BB.png" alt="Balladares Motors" className="h-14 w-auto object-contain drop-shadow-[0_6px_18px_rgba(225,6,0,.45)] group-hover:scale-105 transition-transform" />
                <span className="hidden md:block w-px h-12 bg-gradient-to-b from-transparent via-red-500 to-transparent" />
                <span className="hidden md:block leading-none">
                  <span className="block font-black italic tracking-tighter text- -skew-x-6">
                    BALLADARES <span className="text-[#E10600]">MOTORS</span>
                  </span>
                  <span className="mt-1.5 flex items-center gap-2">
                    <span className="h- w-8 bg-[#FFD000] -skew-x-12 inline-block" />
                    <span className="text- font-black tracking-[0.38em] text-zinc-300">PANEL DE ADMINISTRADOR</span>
                    <span className="text- font-black tracking-[0.2em] text-[#FFD000]">PREMIOS BALLADARES</span>
                  </span>
                </span>
              </Link>
              <Link href={`/ruth/Gertie`} className="h-11 px-7 bg-gradient-to-r from-[#E10600] via-red-500 to-[#E10600] bg-[length:200%_100%] hover:bg-[position:100%_0] text-white rounded-full font-black italic text- tracking-widest grid place-items-center -skew-x-12 border border-red-300/50 shadow-[0_8px_30px_rgba(225,6,0,.5)] transition-all hover:scale-[1.03] active:scale-95">
                <span className="skew-x-12">🎰 TÓMBOLA</span>
              </Link>
              <div className="hidden xl:flex items-center gap-2">
                <span className="px-3.5 py-2 bg-white text-black rounded-full font-black text-xs -skew-x-6 shadow-lg">{total} ÓRDENES</span>
                <span className="px-3.5 py-2 bg-[#FFD000] text-black font-black rounded-full text-xs -skew-x-6 shadow-[0_6px_20px_rgba(255,208,0,.35)]">PÁGINA {page}/{totalPages || 1}</span>
                
              </div>
            </div>
            <div className="flex gap-2 items-center flex-wrap">
              <ExportButton q={q} region={regionFilter} />
              <RegionFilter regiones={regiones.map(r=>r.region)} current={regionFilter} q={q} />
              <AdminSearch defaultValue={q} region={regionFilter} />
            </div>
          </div>
        </div>
        <div className="h-2 opacity-70 bg-[repeating-conic-gradient(#e4e4e7_0%_25%,#09090b_0%_50%)] bg-[length:16px_16px]" />
      </div>

      <div className="max-w- mx-auto p-3 md:p-5 space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`${card} border-red-500/40`}>
            <div className="absolute -right-6 -top-8 text- font-black italic text-red-600/10 select-none">$</div>
            <div className="relative text- tracking-[0.25em] text-red-400 font-black">💰 PLATA ESTIMADA</div>
            <div className="relative text-3xl md:text-4xl font-black italic mt-2">{clp(stats.total_money)}</div>
            <div className="relative mt-2 inline-block bg-red-600/20 border border-red-500/30 text-red-200 px-2.5 py-1 rounded-full text- font-bold">{clp(plataPromedio)} promedio / orden</div>
          </div>
          <div className={`${card} border-yellow-400/40`}>
            <div className="absolute -right-4 -top-8 text- font-black italic text-yellow-400/10 select-none">🎟</div>
            <div className="relative text- tracking-[0.25em] text-yellow-400 font-black">🎟️ TICKETS PAGADOS</div>
            <div className="relative text-3xl md:text-4xl font-black italic text-[#FFD000] mt-2">{stats.paid_tickets}</div>
            <div className="relative mt-2 inline-block bg-yellow-400/15 border border-yellow-400/30 text-yellow-100 px-2.5 py-1 rounded-full text- font-bold">{stats.paid_orders} órdenes • {ticketPromedio.toFixed(2)} tkts/orden</div>
          </div>
          <div className={`${card} border-orange-500/40`}>
            <div className="absolute -right-4 -top-8 text- font-black italic text-orange-500/10 select-none">🔥</div>
            <div className="relative text- tracking-[0.25em] text-orange-400 font-black">🔥 HOY</div>
            <div className="relative text-3xl md:text-4xl font-black italic text-orange-400 mt-2">{hoy.tickets_hoy || 0} <span className="text-base text-white">tkts</span></div>
            <div className="relative mt-2 inline-block bg-orange-500/15 border border-orange-500/30 text-orange-100 px-2.5 py-1 rounded-full text- font-bold">{hoy.ordenes_hoy || 0} órdenes • ayer {hoy.tickets_ayer || 0} tkts</div>
          </div>
          <div className={`${card} border-white/20`}>
            <div className="absolute -right-4 -top-8 text- font-black italic text-white/5 select-none">🏆</div>
            <div className="relative text- tracking-[0.25em] text-zinc-300 font-black">🏆 MEJOR DÍA / 30D</div>
            <div className="relative text-3xl md:text-4xl font-black italic mt-2">{mejorDia?.tickets || 0} <span className="text-base text-zinc-400">tkts</span></div>
            <div className="relative mt-2 inline-block bg-white/10 border border-white/15 px-2.5 py-1 rounded-full text- font-bold">{mejorDia ? new Date(mejorDia.dia).toLocaleDateString('es-CL') : '--'} • {mejorDia?.ordenes || 0} órdenes</div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/40 backdrop-blur p-2 md:p-3">
          <Charts porDia={porDia} porRegion={porRegion} />
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <div className={card}>
            <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-white to-red-600" />
            <div className={titulo}>📍 TOP COMUNAS <span className="text-zinc-500 text- not-italic skew-x-6">dónde compran más</span></div>
            <div className="space-y-3 mt-4">
              {porComuna.map((x:any,i:number)=>(
                <div key={i} className="grid grid-cols-[36px_1fr_auto] gap-3 items-center text-xs">
                  <span className={`w-8 h-8 grid place-items-center rounded-full font-black -skew-x-6 ${i===0?'bg-[#FFD000] text-black':i<3?'bg-red-600 text-white':'bg-zinc-800 text-zinc-300'}`}>{i+1}</span>
                  <div>
                    <div className="flex justify-between gap-2"><span className="font-black italic truncate">{x.comuna}</span><span className="text-zinc-500">{x.region}</span></div>
                    <div className={`${barra} mt-1.5`}><div className="h-full rounded-full bg-gradient-to-r from-zinc-300 via-white to-red-500" style={{width:`${(x.tickets/maxComuna)*100}%`}} /></div>
                  </div>
                  <span className="font-black bg-white/10 border border-white/10 px-2 py-1 rounded-full">{x.tickets} tkts</span>
                </div>
              ))}
            </div>
          </div>

          <div className={card}>
            <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#FFD000] to-red-600" />
            <div className={titulo}>👑 TOP COMPRADORES <span className="text-zinc-500 text- not-italic skew-x-6">sumando todas sus compras</span></div>
            <div className="space-y-3 mt-4">
              {topCompradores.map((x:any,i:number)=>(
                <div key={i} className="grid grid-cols-[36px_1fr_auto] gap-3 items-center text-xs">
                  <span className={`w-8 h-8 grid place-items-center rounded-full font-black -skew-x-6 ${i===0?'bg-[#FFD000] text-black':i<3?'bg-red-600 text-white':'bg-zinc-800 text-zinc-300'}`}>{i===0?'👑':i+1}</span>
                  <div className="min-w-0">
                    <div className="flex justify-between gap-2"><span className="font-black italic truncate">{x.nombre?.toUpperCase()}</span><span className="text-zinc-500 shrink-0">{x.ordenes} compras</span></div>
                    <div className={`${barra} mt-1.5`}><div className="h-full rounded-full bg-gradient-to-r from-red-700 via-red-500 to-[#FFD000]" style={{width:`${(x.tickets/maxComprador)*100}%`}} /></div>
                    <div className="text- text-zinc-500 truncate mt-1">{x.comuna || ''} • {x.region || ''}</div>
                  </div>
                  <span className="font-black text-black bg-[#FFD000] px-2 py-1 rounded-full -skew-x-6">{x.tickets} tkts</span>
                </div>
              ))}
            </div>
          </div>

          <div className={card}>
            <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-red-500 to-orange-400" />
            <div className={titulo}>📦 ¿QUÉ PACK COMPRAN MÁS?</div>
            <div className="space-y-3 mt-4">
              {porPack.map((x:any)=>(
                <div key={x.qty} className="grid grid-cols-[70px_1fr_auto] gap-3 items-center text-xs">
                  <span className={`font-black italic text-center px-2 py-1.5 rounded-xl -skew-x-6 ${x.qty===4?'bg-[#FFD000] text-black':'bg-zinc-800'}`}>x{x.qty} {x.qty===4?'★':''}</span>
                  <div className="h-4 rounded-full bg-white/5 border border-white/5 overflow-hidden"><div className="h-full rounded-full bg-[repeating-linear-gradient(-45deg,#E10600_0_12px,#ff3b30_12px_24px)]" style={{width:`${(x.ordenes/maxPack)*100}%`}} /></div>
                  <span className="font-black">{x.ordenes} ord. <span className="text-zinc-500">({x.tickets} tkts)</span></span>
                </div>
              ))}
            </div>
            <div className="text- text-zinc-500 mt-3">★ El x4 es el pack con descuento, ahí se ve si está funcionando.</div>
          </div>

          <div className="grid gap-4">
            <div className={card}>
              <div className={titulo}>🕐 VENTAS POR HORA</div>
              <div className="flex items-end gap-1 h-28 mt-4">
                {Array.from({length:24}).map((_,h)=>{
                  const x = porHora.find((y:any)=>y.hora===h);
                  const v = x?.tickets || 0;
                  const peak = v === maxHora && v > 0;
                  return (
                    <div key={h} className="flex-1 flex flex-col items-center gap-1.5" title={`${h}:00 - ${v} tkts`}>
                      <div className="w-full bg-white/5 border border-white/5 rounded-t-xl overflow-hidden flex items-end" style={{height:'84px'}}>
                        <div className={`w-full rounded-t-xl ${peak?'bg-gradient-to-t from-red-600 to-[#FFD000]':'bg-gradient-to-t from-red-900 to-red-500'}`} style={{height:`${Math.max(4,(v/maxHora)*100)}%`}} />
                      </div>
                      <span className={`text- font-bold ${peak?'text-[#FFD000]':'text-zinc-600'}`}>{h}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className={card}>
              <div className={titulo}>🎂 EDAD ESTIMADA POR RANGO <span className="text-zinc-500 text-">*</span></div>
              <div className="space-y-3 mt-4">
                {rangosEdad.map(x=>(
                  <div key={x.label} className="grid grid-cols-[56px_1fr_auto] gap-3 items-center text-xs">
                    <span className="font-black italic bg-zinc-800 rounded-full text-center py-1 -skew-x-6">{x.label}</span>
                    <div className={barra}><div className="h-full rounded-full bg-gradient-to-r from-yellow-600 via-[#FFD000] to-white" style={{width:`${(x.total/maxEdad)*100}%`}} /></div>
                    <span className="font-black bg-white/10 border border-white/10 px-2 py-1 rounded-full">{x.total}</span>
                  </div>
                ))}
              </div>
              <div className="text- text-zinc-600 mt-3">* Estimada por rango de RUT, no es fecha de nacimiento real.</div>
            </div>
          </div>
        </div>

        {/* TABLA OSCURA SUAVE */}
        <div className="rounded-3xl border border-white/10 bg-[#121417] text-zinc-100 overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,.55)]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.03]">
            <div className="font-black text-sm tracking-tight">Clientes y órdenes</div>
            <div className="text- font-bold text-zinc-400 bg-white/5 border border-white/10 rounded-full px-2.5 py-1">{total} resultados</div>
          </div>
          <div className="overflow-auto max-h-[calc(100vh-140px)]">
            <table className="w-full text-xs border-collapse table-fixed min-w-">
              <colgroup>
                <col className="w-[24%]" /><col className="w-[14%]" /><col className="w-[26%]" /><col className="w-[6%]" /><col className="w-[30%]" />
              </colgroup>
              <thead className="sticky top-0 z-10 bg-[#171a1f] shadow-[0_1px_0_rgba(255,255,255,.07)]">
                <tr className="text-zinc-500 text- tracking-[0.14em]">
                  <th className="text-left font-black px-4 py-2.5">CLIENTE / ORDEN</th>
                  <th className="text-left font-black px-3 py-2.5">RUT / CEL</th>
                  <th className="text-left font-black px-3 py-2.5">CONTACTO / UBICACIÓN</th>
                  <th className="text-center font-black px-1 py-2.5">QTY</th>
                  <th className="text-left font-black px-3 py-2.5 text-yellow-400/80">🎟️ TICKETS</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((o:any)=>{
                  const ubi = formatUbicacion(o.region, o.ciudad, o.comuna);
                  const tickets = (o.tickets||'').split(',').filter(Boolean);
                  return (
                  <tr key={o.id} className="border-b border-white/5 last:border-0 odd:bg-white/[0.015] hover:bg-white/[0.04] transition-colors align-top">
                    <td className="px-4 py-2.5">
                      <div className="font-black text- leading-tight truncate" title={o.nombre}>{o.nombre?.toUpperCase()}</div>
                      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                        <span className="text- font-bold text-zinc-500 truncate">{o.order_code}</span>
                        <span className={`px-1.5 py-0.5 rounded-md font-black text- ${o.status?.toLowerCase()==='paid'?'bg-emerald-400/15 text-emerald-300':'bg-amber-400/15 text-amber-300'}`}>{o.status}</span>
                        <span className="text-zinc-500 font-bold text-">{new Date(o.created_at).toLocaleDateString('es-CL')}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <div className="font-black text-zinc-100">{o.rut}</div>
                      <div className="text-zinc-400 font-bold mt-0.5 truncate">{o.celular}</div>
                      <div className="text-zinc-500 font-bold mt-0.5">{edadEstimadaPorRut(o.rut) ?? '--'} años est.</div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="truncate font-bold text-zinc-200" title={o.email}>{o.email}</div>
                      <div className="truncate mt-0.5" title={`${ubi.region} • ${ubi.ciudadComuna}`}>
                        <span className="text-red-400 font-black">{ubi.region}</span>
                        <span className="text-zinc-400 font-bold"> • {ubi.ciudadComuna}</span>
                      </div>
                      <div className="truncate text-zinc-500 mt-0.5" title={o.direccion}>{o.direccion}</div>
                    </td>
                    <td className="px-1 py-2.5 text-center">
                      <span className="inline-grid place-items-center min-w-7 h-7 px-1.5 rounded-full bg-red-500/90 text-white font-black text-">{o.qty}</span>
                    </td>
                    <td className="px-3 py-2.5 bg-yellow-400/[0.02] border-l border-white/5">
                      <TicketsCell tickets={tickets} />
                    </td>
                  </tr>
                  )
                })}
              </tbody>
            </table>
            {rows.length===0 && <div className="py-16 text-center text-zinc-500 text-sm font-black">Sin resultados</div>}
          </div>
          <div className="flex flex-wrap gap-3 justify-between items-center px-4 py-3 bg-white/[0.03] border-t border-white/5">
            <div className="text-zinc-500 font-black text- tracking-widest">MOSTRANDO {total===0?0:OFFSET+1}-{Math.min(OFFSET+LIMIT, total)} DE {total}</div>
            <div className="flex gap-2">
              {page>1 && <Link href={buildUrl(page-1)} className="px-4 h-9 grid place-items-center bg-white/5 text-zinc-300 border border-white/10 rounded-full font-black text-xs hover:bg-white/10 transition-colors">← Anterior</Link>}
              {page<totalPages && <Link href={buildUrl(page+1)} className="px-5 h-9 grid place-items-center bg-[#FFD000] text-black rounded-full font-black text-xs hover:bg-yellow-300 transition-colors">Siguiente →</Link>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}