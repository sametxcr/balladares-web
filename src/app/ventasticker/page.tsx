"use client"

import { useState, useEffect, useRef } from "react";
import { Holtwood_One_SC } from "next/font/google";
const holtwood = Holtwood_One_SC({ weight: "400", subsets: ["latin"] });
type CartItem = { qty: number };

const PRECIO_UNITARIO = 3000;
const PRECIO_DESCUENTO = 2500;
const MIN_DESCUENTO = 4;

function calcularTotal(qty: number) {
  const subtotalSinDescuento = qty * PRECIO_UNITARIO;
  const precioUnitario = qty >= MIN_DESCUENTO ? PRECIO_DESCUENTO : PRECIO_UNITARIO;
  const total = qty * precioUnitario;
  const descuento = subtotalSinDescuento - total;
  return { subtotalSinDescuento, total, descuento, precioUnitario };
}



export default function ventastickerPage() {
const [menuOpen, setMenuOpen] = useState(false);
const [waMenuOpen, setWaMenuOpen] = useState(false);
const waRef = useRef<HTMLDivElement>(null);
const [basesOpen, setBasesOpen] = useState(false);
useEffect(() => {
  if (!waMenuOpen) return;
  const handleClickOutside = (e: MouseEvent | TouchEvent) => {
    if (waRef.current && !waRef.current.contains(e.target as Node)) {
      setWaMenuOpen(false);
    }
  };
  // espera un tick pa que no se cierre al mismo click que lo abre
  setTimeout(() => {
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
  }, 100);
  return () => {
    document.removeEventListener('mousedown', handleClickOutside);
    document.removeEventListener('touchstart', handleClickOutside);
  };
}, [waMenuOpen]);

useEffect(() => {
  const alSalirDeFull = () => {
    if (!document.fullscreenElement) {
      setNissanFull(false);
    }
  };
  document.addEventListener("fullscreenchange", alSalirDeFull);
  return () => {
    document.removeEventListener("fullscreenchange", alSalirDeFull);
  };
}, []);

const nissanRef = useRef<HTMLVideoElement>(null);
const [mutedNissan, setMutedNissan] = useState(true);
const [nissanFull, setNissanFull] = useState(false);
const [muted1, setMuted1] = useState(true);
const [muted2, setMuted2] = useState(true);
const WHATSAPP_BALLADARESMOTORS = "56932285399";
const WHATSAPP_PREMIOSBALLADARES = "56998804732";
const WHATSAPP_GRUAS = "56966362779";
const INSTAGRAM = "https://www.instagram.com/balladaresmotor/";

const WHATSAPPS = [
  { label: "BALLADARES-MOTORS", num: WHATSAPP_BALLADARESMOTORS, msg: "Hola Balladares Motors! Quiero info general", icon: "🏁" },
  { label: "PREMIOS-BALLADARES", num: WHATSAPP_PREMIOSBALLADARES, msg: "Hola Premios Balladares! - Quiero Informacion acerca de..." , icon: "🏆" },
  { label: "GRÚAS MENESES", num: WHATSAPP_GRUAS, msg: "Hola Grúas Meneses! Vengo de Balladares Motors", icon: "🪝" },
];
	
const [cartOpen, setCartOpen] = useState(false);
const [cartQty, setCartQty] = useState(1);
const [specOpen, setSpecOpen] = useState(false);
const [galeriaOpen, setGaleriaOpen] = useState(false);
const [fotoActiva, setFotoActiva] = useState(0);

const FOTOS_P11 = [
  "/P11/IMG_20261116_113729.jpg.jpeg",
  "/P11/IMG_20261116_113737.jpg.jpeg",
  "/P11/IMG_20261116_113749.jpg.jpeg",
  "/P11/IMG_20261116_113809.jpg.jpeg",
  "/P11/IMG_20261116_113814.jpg.jpeg",
  "/P11/IMG_20261116_113818.jpg.jpeg",
  "/P11/IMG_20261116_114118.jpg.jpeg",
  "/P11/IMG_20261116_114149.jpg.jpeg",
  "/P11/IMG_20261116_114226.jpg.jpeg",
  "/P11/IMG_20261116_114228.jpg.jpeg",
  "/P11/IMG_20261116_114245.jpg.jpeg",
  "/P11/IMG_20261116_114249.jpg.jpeg",
  "/P11/IMG_20261116_114250_1.jpg.jpeg",
  "/P11/IMG_20261116_114255.jpg.jpeg",
  "/P11/IMG_20261116_114302.jpg.jpeg",
  "/P11/IMG_20261116_114355.jpg.jpeg",
  "/P11/IMG_20261116_114358.jpg.jpeg",
  "/P11/IMG_20261116_114408.jpg.jpeg",
  "/P11/IMG_20261116_114419.jpg.jpeg",
  "/P11/IMG_20261116_114427.jpg.jpeg",
  "/P11/IMG_20261116_114446.jpg.jpeg",
  "/P11/IMG_20261116_114453.jpg.jpeg",
  "/P11/IMG_20261116_114510.jpg.jpeg",
  "/P11/IMG_20261116_114518.jpg.jpeg",
  "/P11/IMG_20261116_114525.jpg.jpeg",
  "/P11/IMG_20261116_114531.jpg.jpeg",
  "/P11/IMG_20261116_114555.jpg.jpeg",
  "/P11/IMG_20261116_114610.jpg.jpeg",
  "/P11/IMG_20261116_114611_1.jpg.jpeg",
  "/P11/IMG_20261116_114614.jpg.jpeg",
  "/P11/IMG_20261116_114621.jpg.jpeg",
  "/P11/IMG_20261116_114625.jpg.jpeg",
  "/P11/IMG_20261116_114631.jpg.jpeg",
  "/P11/IMG_20261116_114640.jpg.jpeg",
  "/P11/IMG_20261116_114647.jpg.jpeg",
  "/P11/IMG_20261116_114655.jpg.jpeg",
  "/P11/IMG_20261116_114659.jpg.jpeg",
  "/P11/IMG_20261116_114701.jpg.jpeg",
  "/P11/IMG_20261116_114714.jpg.jpeg",
  "/P11/IMG_20261116_114717.jpg.jpeg",
  "/P11/IMG_20261116_114723.jpg.jpeg",
  "/P11/IMG_20261116_114750.jpg.jpeg",
];

async function abrirNissanFull() {
  const video = nissanRef.current;
  if (!video) return;
  try {
    if (video.requestFullscreen) {
      await video.requestFullscreen();
    } else if ((video as any).webkitEnterFullscreen) {
      (video as any).webkitEnterFullscreen();
    }
    // intenta bloquear en horizontal (solo Android / celu)
    try {
      await (screen.orientation as any).lock("landscape");
    } catch {}
    setNissanFull(true);
  } catch {}
}

async function cerrarNissanFull() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    }
  } catch {}
  try {
    (screen.orientation as any).unlock?.();
  } catch {}
  setNissanFull(false);
}

function openCart(initialQty: number) {
  setCartQty(initialQty);
  setCartOpen(true);
}
function goToCheckout() {
  window.location.href = `/checkout?qty=${cartQty}`;
}

  return (
    <div className="bg-black text-white min-h-screen">
  
<nav className="fixed top-0 w-full bg-black border-b-2 border-red-600 flex justify-between items-center pl-1 pr-4 py-2.5" style={{zIndex: 100}}>
  <img src="/BB.png" alt="Balladares Motors" className="h-11 w-auto -ml-2 shrink-0" style={{objectFit:"contain", transform:"scaleX(1.44) scaleY(1.06)", transformOrigin:"left center", height:52}} />
  
  {/* DESKTOP */}
  <div className="hidden lg:flex gap-3 text-sm font-black tracking-wider" style={{position:'absolute', left:'50%', top:'50%', transform:'translate(-50%, -50%)'}}>
    {[
      {id:"inicio", label:"INICIO", href:"/#top"},
      {id:"nosotros", label:"NOSOTROS", href:"/#nosotros"},
      {id:"servicios", label:"SERVICIOS", href:"/#servicios"},
      {id:"galeria", label:"GALERÍA", href:"/#galeria"},
      {id:"contacto", label:"CONTACTO", href:"/#contacto"},
      {id:"stickers", label:"STICKERS", href:"/ventasticker", highlight: true},
    ].map(link=>(
      <a key={link.id} href={link.href} className={`relative px-4 py-2 border hover:border-red-600 hover:bg-red-600/10 group ${link.highlight ? 'bg-red-600 border-red-600 text-white' : 'border-white/10'}`} style={{transform:"skewX(-12deg)"}}>
        <span className="group-hover:text-red-500" style={{transform:"skewX(12deg)", display:"block"}}>{link.label}</span>
      </a>
    ))}
  </div>

  <button
  onClick={()=>setMenuOpen(!menuOpen)}
  className="lg:hidden absolute top-2 right-2 w-10 h-10 bg-black flex items-center justify-center z-[101] active:scale-95"
>
  <img
  src={menuOpen? "/X.png" : "/casco.png"}
  alt="menu"
  className="w-8 h-8 object-contain"
  style={{
    filter: menuOpen? "none" : "brightness(0) invert(1)",
    mixBlendMode: "screen"
  }}
/>
</button>
<h2 className={`${holtwood.className} absolute bottom-[4px] right-[10px] md:bottom-[8px] md:right-[14px] text-[12px] md:text-[16px] font-black italic leading-[0.9] tracking-wider text-white text-right`}>
  <span className="block md:inline">EL PODER DE UN</span>
  <span className="block text-red-600 md:inline md:ml-1.5">BUEN SERVICIO</span>
</h2>


</nav>


{menuOpen && (
  <div className="fixed inset-0 bg-black z-[90] lg:hidden flex flex-col pt-24 px-6 gap-3">
    {[
      {label:"INICIO", href:"/"},
      {label:"NOSOTROS", href:"/#nosotros"},
      {label:"SERVICIOS", href:"/#servicios"},
      {label:"GALERÍA", href:"/#galeria"},
      {label:"CONTACTO", href:"/#contacto"},
      {label:"STICKERS", href:"/ventasticker", highlight: true},
    ].map(link=>(
      <a key={link.label} href={link.href} onClick={()=>setMenuOpen(false)} className={`text-center py-4 font-black text-lg tracking-widest border ${link.highlight ? 'bg-red-600 border-red-600 text-white' : 'bg-white/5 border-white/10 text-white'}`}>
        {link.label}
      </a>
    ))}
  </div>
)}

<section className="relative bg-zinc-900 py-24 md:py-32 px-6 border-b-2 border-red-900 overflow-hidden flex flex-col items-center justify-center min-h-" style={{marginTop:58}}>

 <video
  src="/circle.mp4"
  autoPlay
  loop
  muted
  playsInline
  preload="auto"
  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none mix-blend-screen object-cover
  h-[150%] w-auto
  md:h-[300%] md:w-auto"
  style={{
    transform: "translate(-50%, -50%) scale(1.0)",
    opacity: 0.80
  }}
/>

  <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/30 via-zinc-900/60 to-zinc-900 pointer-events-none" />

  <div className="relative z-10 w-full max-w-5xl flex flex-col items-center text-center">

    <h1 className="font-black italic text-5xl md:text-7xl leading-[0.9] tracking-tighter text-white">
      COMPRA TUS <br />
      <span className="text-red-600">STICKERS</span><br />
      DIGITALES
    </h1>

    <div className="mt-6 flex items-center gap-4 max-w-2xl">
  <img src="/copa_balladares_3d_FINAL.png" alt="Copa Balladares" className="w-14 h-14 md:w-20 md:h-20 object-contain drop-shadow-[0_0_20px_rgba(250,204,21,0.6)] flex-shrink-0" />
  <p className="text-lg md:text-xl font-black tracking-wide text-white/60 leading-none">
    Y GANA UNO DE LOS <br />
    <span className="text-white">INCREÍBLES PREMIOS BALLADARES</span>
  </p>
</div>

<div className="mt-10 relative flex flex-col items-center">
  {/* FLECHAS QUE APUNTAN - ARRIBA */}
  <div className="flex items-center gap-3 mb-3 animate-bounce">
    <span className="text-[#FFD000] text-2xl font-black">↘</span>
    <span className="bg-[#FFD000] text-black font-black italic text- tracking-[0.2em] px-3 py-1 rounded-full">¡CLICK AQUÍ!</span>
    <span className="text-[#FFD000] text-2xl font-black">↙</span>
  </div>

  {/* FLECHAS LATERALES + BOTON */}
  <div className="relative flex items-center gap-4">
    {/* flecha izquierda */}
    <div className="hidden md:flex items-center gap-2 animate-[pulse_1s_ease-in-out_infinite]">
      <span className="text-[#E10600] font-black text-3xl">›</span>
      <span className="text-[#E10600] font-black text-3xl -ml-2">›</span>
      <span className="text-[#E10600] font-black text-3xl -ml-2">›</span>
    </div>

    <a
      href="#packs"
      className="group relative inline-flex items-center gap-4 bg-[#E10600] text-white pl-2 pr-8 py-2.5 rounded-full font-black italic tracking-wider hover:bg-white hover:text-black transition-all duration-300 hover:scale-[1.05] shadow-[0_0_60px_rgba(225,6,0,0.8)] border-2 border-white/10 hover:border-black"
    >
      <div className="w-12 h-12 bg-black text-[#FFD000] rounded-full grid place-items-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
      </div>
      <div className="flex flex-col items-start leading-none">
        <span className="text- tracking-tighter">COMPRAR STICKERS</span>
        <span className="text- not-italic font-mono font-bold tracking-[0.2em] opacity-80">DESDE $3.000 • SORTEO ACTIVO</span>
      </div>
      <div className="ml-2 w-8 h-8 bg-white/20 group-hover:bg-black/10 rounded-full grid place-items-center group-hover:translate-x-1 transition-transform">
        <span className="text-xl">→</span>
      </div>
      {/* brillo */}
      <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] group-hover:left-[100%] transition-all duration-700" />
      </div>
    </a>

    {/* flecha derecha */}
    <div className="hidden md:flex items-center gap-2 animate-[pulse_1s_ease-in-out_infinite]">
      <span className="text-[#E10600] font-black text-3xl">‹</span>
      <span className="text-[#E10600] font-black text-3xl -ml-2">‹</span>
      <span className="text-[#E10600] font-black text-3xl -ml-2">‹</span>
    </div>
  </div>

  {/* flechas abajo apuntando arriba */}
  <div className="md:hidden flex gap-8 mt-3 animate-bounce">
    <span className="text-[#E10600] text-3xl font-black">↑</span>
    <span className="text-[#E10600] text-3xl font-black">↑</span>
  </div>
</div>

{/* 3 BADGES PRO - BALLADARES */}
<div className="mt-12 flex flex-col items-center gap-4">
  <div className="flex flex-wrap gap-3 justify-center">
    <div className="group flex items-center gap-3 bg-zinc-900 border border-white/5 rounded-full pl-1.5 pr-5 py-1.5 hover:border-yellow-400/30 transition-all">
      <div className="w-8 h-8 bg-yellow-400 text-black rounded-full flex items-center justify-center font-black">✓</div>
      <span className="font-black italic tracking-widest text-white">COMPRA <span className="text-zinc-500 not-italic font-bold">100% SEGURA</span></span>
    </div>

    <div className="group flex items-center gap-3 bg-zinc-900 border border-white/5 rounded-full pl-1.5 pr-5 py-1.5 hover:border-yellow-400/30 transition-all">
      <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
      </div>
      <span className="font-black italic tracking-widest text-white">STICKERS <span className="text-zinc-500 not-italic font-bold">AL INSTANTE</span></span>
    </div>

    <div className="group flex items-center gap-3 bg-zinc-900 border border-white/5 rounded-full pl-1.5 pr-5 py-1.5 hover:border-yellow-400/30 transition-all">
      <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
      </div>
      <span className="font-black italic tracking-widest text-white">VENTA <span className="text-zinc-500 not-italic font-bold">TRANSPARENTE</span></span>
    </div>
  </div>

  {/* BOTON NUEVO */}
  <a
    href="#como-funciona"
    className="group flex items-center gap-3 bg-white text-black border border-white rounded-full pl-1.5 pr-6 py-1.5 font-black italic text- tracking-widest  hover:border-yellow-400 transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
  >
    <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center">
      <span className="text-">⚡</span>
    </div>
    SORTEO DIGITAL PERSONALIZADO
  </a>
</div>
</div>
  
</section>

{/* ===== NUESTROS PARTNERS ===== */}
<section className="py-16 px-6 bg-[#050505] border-y border-yellow-400/10 relative overflow-hidden">
  {/* glow sutil detrás del titulo */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w- h- bg-yellow-400/5 blur- pointer-events-none" />
  
  <div className="max-w-6xl mx-auto text-center relative z-10">
    <div className="inline-flex items-center gap-3 mb-2">
      <div className="w-8 h- bg-yellow-400" />
      <span className="bg-yellow-400 text-black font-black text- tracking-[0.4em] px-3 py-1 rounded-full">ALIANZA OFICIAL</span>
      <div className="w-8 h- bg-yellow-400" />
    </div>
    
    <h2 className="font-black italic text-3xl md:text-5xl tracking-tighter leading-none">
      NUESTROS <span className="text-yellow-400">PARTNERS</span>
    </h2>
    <p className="text-white/30 text- font-bold tracking-[0.3em] mt-3 uppercase">Marcas que creen en el proyecto Balladares</p>
    
    <div className="mt-10 flex flex-wrap justify-center items-center gap-12">
  <img 
    src="/gruas.png" 
    alt="Meneses Grúas y Transportes" 
    className="h-28 md:h-36 w-auto object-contain opacity-100 hover:scale-[1.05] transition-all duration-300 drop-shadow-[0_0_25px_rgba(255,255,255,0.1)]"
  />
</div>
  </div>
</section>

    <section className="py-20 px-6 bg-[#080808] text-white relative overflow-hidden">
  {/* glow amarillo */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w- h- bg-yellow-400/20 blur- rounded-full pointer-events-none" />

  <div className="max-w-7xl mx-auto relative z-10">
    <div className="text-center mb-12">
      <span className="bg-yellow-400 text-black font-black text- tracking-[0.3em] px-5 py-2 rounded-full">BALLADARES VAULT • AÑO 2026</span>
      <h2 className="font-black italic text-[32px] leading-[0.9] md:text-5xl lg:text-6xl mt-6 tracking-tighter">
  PREMIOS QUE SE <span className="text-yellow-400">DESBLOQUEAN</span>
</h2>
<h2 className="font-black italic text-[20px] leading-[0.9] md:text-5xl lg:text-3xl mt-3 tracking-tighter">
  COMIENZA LA TRILOGIA  <span className="text-red-500">NISSAN</span>
</h2>
<h2 className="font-black italic text-[20px] leading-[0.9] md:text-5xl lg:text-2xl mt-2 tracking-tighter">
  NINGUN AUTO ESTA  <span className="text-red-500">STOCK!!!</span>
</h2>
      <p className="text-zinc-400 text-xs md:text-sm mt-4 font-bold tracking-wide max-w-3xl mx-auto">
        TODOS NUESTROS CODIGOS EMPIEZAN CON <span className="text-white font-mono">BMxxxxxxx</span>
      </p>
    </div>

   {/* ==== INICIO - COMO FUNCIONA - PEGALO AQUI ==== */}
 <div className="max-w-6xl mx-auto mb-8">
  <div className="bg-zinc-900 border border-yellow-400/30 rounded-2xl overflow-hidden">
    <div className="bg-yellow-400 text-black px-4 py-2 flex justify-between items-center">
      <span className="font-black italic text-xs tracking-widest">¿CÓMO FUNCIONA? • TRILOGÍA VAULT</span>
      <span className="text- font-black bg-black text-yellow-400 px-2 py-0.5 rounded-full">BM•TICKET = 1 OPORTUNIDAD</span>
    </div>
    <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/5">
      <div className="p-4 flex gap-3 items-start">
        <div className="w-8 h-8 rounded-full bg-yellow-400 text-black grid place-items-center font-black text-sm shrink-0">1</div>
        <div>
          <div className="font-black italic text-sm text-white leading-none">B13 EDICIÓN BALLADARES</div>
          <div className="text- font-black bg-green-600 text-white inline-block px-2 py-0.5 rounded-full mt-1.5">✓ PREMIO ENTREGADO</div>
          <p className="text- font-black bg-RED-600 text-white inline-block px-1 py-0.5 rounded-full mt-1.5">Ganador: OSCAR ACUÑA VASQUEZ</p>
		  <p className="text- font-black bg-yellow-600 text-white inline-block px-1 py-0.5 rounded-full mt-1.5">BM:2631398</p>
        </div>
      </div>
      <div className="p-4 flex gap-3 items-start">
        <div className="w-8 h-8 rounded-full bg-yellow-400 text-black grid place-items-center font-black text-sm shrink-0">2</div>
        <div>
          <div className="font-black italic text-sm text-white leading-none">PRIMERA P11 NEO VVL</div>
          <div className="text- font-black bg-red-600 text-white inline-block px-2 py-0.5 rounded-full mt-1.5"> "2000" NÚMEROS</div>
          <p className="text- text-zinc-400 mt-1.5 leading-[1.3]">Segundo sorteo. Joya por Generaciones...</p>
        </div>
      </div>
      <div className="p-4 flex gap-3 items-start opacity-60">
        <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 text-zinc-400 grid place-items-center font-black text-sm shrink-0">3</div>
        <div>
          <div className="font-black italic text-sm text-zinc-300 leading-none">350Z HR MANUAL</div>
          <div className="text- font-black bg-zinc-800 text-zinc-400 inline-block px-2 py-0.5 rounded-full mt-1.5">(X) NÚMEROS</div>
          <p className="text- text-zinc-500 mt-1.5 leading-[1.3]">Tercer Sorteo. Gran final de la trilogía. Cierre de la saga.</p>
        </div>
      </div>
    </div>
  </div>
</div>
    {/* ==== FIN - COMO FUNCIONA ==== */}
	
{/* AMBOS SHORT */}

<div className="max-w-4xl mx-auto mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">

  {/* TEAM BM #1 */}
  <div className="relative rounded-2xl overflow-hidden border-2 border-red-600/50 bg-black aspect-[9/16]">
    <video
      src="/1.mp4"
      className="absolute inset-0 w-full h-full object-cover"
      autoPlay
      muted={muted1}
      loop
      playsInline
      preload="auto"
    />
    <div className="absolute top-3 left-3 bg-red-600 text-white font-black text-xs px-3 py-1 rounded-full z-10">🔥TEAM BM#1</div>

    {/* BOTON VOLUMEN */}
    <button
      onClick={() => setMuted1(!muted1)}
      className="absolute bottom-3 right-3 z-10 w-10 h-10 bg-black/70 border border-white/20 text-white rounded-full grid place-items-center text-lg hover:bg-black"
    >
      {muted1 ? "🔇" : "🔊"}
    </button>
  </div>

  {/* TEAM BM #2 */}
  <div className="relative rounded-2xl overflow-hidden border-2 border-yellow-400/50 bg-black aspect-[9/16]">
    <video
      src="/2.mp4"
      className="absolute inset-0 w-full h-full object-cover"
      autoPlay
      muted={muted2}
      loop
      playsInline
      preload="auto"
    />
    <div className="absolute top-3 left-3 bg-yellow-400 text-black font-black text-xs px-3 py-1 rounded-full z-10">⚡TEAM BM#2</div>

    {/* BOTON VOLUMEN */}
    <button
      onClick={() => setMuted2(!muted2)}
      className="absolute bottom-3 right-3 z-10 w-10 h-10 bg-black/70 border border-white/20 text-white rounded-full grid place-items-center text-lg hover:bg-black"
    >
      {muted2 ? "🔇" : "🔊"}
    </button>
  </div>
</div>


{/* ===== VIDEO 【entity-NISSAN¦canonical_name=Nissan】 - DESPUES DE LOS SHORTS ===== */}
<div className="max-w-none md:max-w-4xl mx-auto mb-8 px-0 md:px-4">
  <div className="relative mx-auto w-full max-w-none md:max-w-[850px] rounded-none md:rounded-2xl overflow-hidden border-2 border-yellow-400/50 bg-black aspect-video shadow-[0_0_50px_rgba(250,204,21,0.25)]">

    <video
      ref={nissanRef}
      src="/nissan.mp4"
      className="absolute inset-0 w-full h-full object-cover"
      autoPlay
      muted={mutedNissan}
      loop
      playsInline
      preload="auto"
      
    />

   

    {/* BOTONES ABAJO DERECHA */}
    <div className="absolute bottom-3 right-3 z-10 flex gap-2">
      {/* SONIDO */}
      <button
        onClick={() => setMutedNissan(!mutedNissan)}
        className="w-10 h-10 bg-black/70 border border-white/20 text-white rounded-full grid place-items-center text-lg hover:bg-black"
      >
        {mutedNissan ? "🔇" : "🔊"}
      </button>

      {/* PANTALLA COMPLETA */}
      <button
        onClick={abrirNissanFull}
        className="w-10 h-10 bg-black/70 border border-white/20 text-white rounded-full grid place-items-center text-lg hover:bg-black"
      >
        ⛶
      </button>
    </div>

    {/* X PARA SALIR - SOLO CUANDO ESTA EN FULLSCREEN */}
    {nissanFull && (
      <button
        onClick={cerrarNissanFull}
        className="absolute top-3 right-3 z-20 w-10 h-10 bg-red-600 text-white rounded-full grid place-items-center font-black text-lg"
      >
        ✕
      </button>
    )}

  </div>

  {/* TEXTO AFUERA DEL VIDEO, YA NO ENCIMA */}
  <div className="mt-4 text-center">
    <p className="font-black italic text-white text-lg leading-none">
      ¿TE IMAGINAS <span className="text-yellow-400">LLEVÁRTELO?</span>
    </p>
    <a
      href="#packs"
      className="mt-3 inline-block bg-red-600 text-white font-black italic text-xs px-6 py-2.5 rounded-full hover:bg-white hover:text-black transition"
    >
      COMPRAR STICKER →
    </a>
  </div>
</div>



   <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* PREMIO 1 - COPA 350Z */}
      <div className="lg:col-span-6 self-start relative bg-gradient-to-b from-zinc-900 to-black rounded- border border-yellow-400/40 p-[1.5px]">
        <div className="bg-black rounded- overflow-hidden h-full flex flex-col">
          <div className="p-6 flex justify-between items-center bg-black">
            <span className="bg-yellow-400 text-black font-black text-xs px-4 py-1.5 rounded-full">🔥 PREMIO ACTIVO</span>
            <span className="font-mono text- text-zinc-500">VAULT #02 / 03</span>
          </div>
          <div className="relative flex-1 bg-gradient-to-b from-[#111] to-black flex items-center justify-center py-10 min-h-">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(250,204,21,0.28),_transparent_65%)]" />
            <img
              src="/2.png"
              alt="Copa 350Z Negro Gold"
              className="relative z-10 w-[90%] max-w- object-contain drop-shadow-[0_0_60px_rgba(250,204,21,0.7)] hover:scale-105 transition-transform duration-700"
            />
          </div>
         

		 <div className="p-7 bg-zinc-950 border-t border-white/5">
  <h3 className="font-black italic text-3xl leading-none">PRIMERA CAMINO</h3>
  <p className="text-yellow-400 font-black text-xs tracking-[0.2em] mt-2">EDICIÓN BALLADARES MOTORS "NEO VVL"</p>

  {/* BOTON GALERIA - ARRIBA DE SPEC */}
  <div className="mt-4 flex gap-2">
    <button
      onClick={() => setGaleriaOpen(!galeriaOpen)}
      className="flex-1 bg-white text-black font-black text-xs py-3 rounded-full hover:bg-yellow-400 active:scale-[0.98] transition"
    >
      📸 GALERÍA DE FOTOS {galeriaOpen ? "▲" : "▼"}
    </button>
  </div>

  {/* GALERIA DESPLEGABLE */}
  {galeriaOpen && (
    <div className="mt-3 bg-zinc-900 border border-white/10 rounded-xl p-3">
      <div className="grid grid-cols-3 gap-2">
        {FOTOS_P11.map((foto, i) => (
          <button
            key={foto}
            onClick={() => setFotoActiva(i)}
            className="relative aspect-square rounded-lg overflow-hidden border border-white/10 hover:border-yellow-400 transition group"
          >
            <img
              src={foto}
              alt={`Primera P11 ${i + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {/* FOTO EN GRANDE */}
      <div className="mt-3 relative rounded-xl overflow-hidden bg-black border border-white/10">
        <img
          src={FOTOS_P11[fotoActiva]}
          alt="Primera P11 seleccionada"
          className="w-full max-h- object-contain bg-black"
        />
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
          <button
            onClick={() => setFotoActiva((fotoActiva - 1 + FOTOS_P11.length) % FOTOS_P11.length)}
            className="w-9 h-9 bg-black/70 border border-white/20 text-white rounded-full font-black"
          >‹</button>
          <span className="px-3 py-2 bg-black/70 border border-white/20 text-white text-xs font-black rounded-full">
            {fotoActiva + 1} / {FOTOS_P11.length}
          </span>
          <button
            onClick={() => setFotoActiva((fotoActiva + 1) % FOTOS_P11.length)}
            className="w-9 h-9 bg-black/70 border border-white/20 text-white rounded-full font-black"
          >›</button>
        </div>
      </div>
    </div>
  )}

  {/* BOTONES ABAJO + SPEC */}
  <div className="mt-5 flex gap-2">
    <div className="flex-1 bg-white text-black font-black text-center text-xs py-3 rounded-full">INCLUIDO EN TU COMPRA</div>
    <div className="bg-zinc-900 border border-white/10 text-white font-mono text-xs px-4 py-3 rounded-full">BM•TICKET</div>
    <button
      onClick={() => setSpecOpen(!specOpen)}
      className="bg-yellow-400 text-black font-black text-xs px-4 py-3 rounded-full hover:bg-yellow-300 active:scale-95"
    >
      SPEC {specOpen ? "▲" : "▼"}
    </button>
  </div>

  {specOpen && (
    <div className="mt-3 bg-zinc-900 border border-yellow-400/30 rounded-xl p-4 text-left">
      <p className="font-black italic text-sm text-yellow-400 tracking-widest">SPEC - PRIMERA NEO VVL</p>
      <p className="text-zinc-300 text-sm font-bold mt-1">-Suspension regulable - D2 racing</p>
	  <p className="text-zinc-300 text-sm font-bold mt-1">-ECU Nismotronic Con RJ45 a la vista</p>
	  <p className="text-zinc-300 text-sm font-bold mt-1">-Llantas Originales</p>
	  <p className="text-zinc-300 text-sm font-bold mt-1">-Motor NEO VVL</p>
	  <p className="text-zinc-300 text-sm font-bold mt-1">-FULL CVT</p>
	  <p className="text-zinc-300 text-sm font-bold mt-1">-Caja LSD Mecanico</p>
	  <p className="text-zinc-300 text-sm font-bold mt-1">-Full Equipo</p>
    </div>
  )}
</div>
        </div>
      </div>

   <div className="lg:col-span-6 self-start grid grid-cols-1 gap-5">
  {[
    {
      id: 3,
      label: "VAULT #03",
      cat: "DRIFT /JDM /RACING/4X4",
      title: "350Z HR MANUAL",
      subtitle: "EDICIÓN BALLADARES MOTORS \"350Z HR MANUAL\"",
      img: "/350Z_sin_fondo.png"
    },
  ].map((sorteo) => (
    <div key={sorteo.id} className="relative bg-gradient-to-b from-zinc-900 to-black rounded-xl border border-white/10 p-[1.5px] hover:border-yellow-400/40 transition-all group">
      <div className="bg-black rounded-xl overflow-hidden h-full flex flex-col">

        {/* HEADER IGUAL QUE B13 */}
        <div className="p-5 flex justify-between items-center bg-black">
          <span className="bg-white/10 text-white/70 text- font-black px-4 py-1.5 rounded-full tracking-widest">PREMIO</span>
          <span className="font-mono text- text-zinc-500">VAULT #0{sorteo.id} / 03</span>
        </div>

        {/* IMAGEN GRANDE COMO B13 */}
        <div className="relative flex-1 bg-gradient-to-b from-[#111] to-black flex items-center justify-center py-8 min-h-">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(250,204,21,0.15),_transparent_65%)]" />
          <img
            src={sorteo.img}
            alt={sorteo.title}
            className="relative z-10 w-[85%] object-contain drop-shadow-[0_0_40px_rgba(250,204,21,0.5)] group-hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* PIES IGUAL QUE B13 */}
        <div className="p-6 bg-zinc-950 border-t border-white/5">
          <h3 className="font-black italic text-2xl leading-none">{sorteo.title}</h3>
          <p className="text-yellow-400 font-black text- tracking-[0.2em] mt-2 uppercase">{sorteo.subtitle}</p>
          <div className="mt-4 flex gap-2">
            <div className="flex-1 bg-white/5 border border-white/10 text-white/50 font-black text-center text- py-3 rounded-full tracking-widest">BALLADARES</div>
            <div className="bg-zinc-900 border border-white/10 text-white font-mono text- px-4 py-3 rounded-full">BM•TICKET</div>
          </div>
        </div>

      </div>
    </div>
  ))}

</div>
    </div>
  </div>
</section>

     <section id="packs" className="py-20 md:py-24 px-4 md:px-6 bg-black relative overflow-visible">
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w- h- bg-red-600/10 blur- pointer-events-none" />
  <div className="relative z-10 max-w-5xl mx-auto overflow-visible">
    <h2 className="font-black italic text-4xl md:text-6xl text-center tracking-tighter leading-[0.85]">
      COMPRA TUS <span className="text-red-600">STICKERS</span> HOY
    </h2>
    <p className="text-center text-white/50 font-bold text-xs md:text-sm mt-4 tracking-wide uppercase">
      El link de descarga te llegará al correo • Participas al instante
    </p>
	
    <div className="grid md:grid-cols-2 gap-10 md:gap-12 max-w-4xl mx-auto mt-10 md:mt-14 place-items-center overflow-visible">
      {/* CARD 1x */}
      <div className="relative w-full max-w- md:max-w-none rounded-2xl p-[1.5px] bg-white/10">
        <div className="rounded-2xl bg-black p-7 md:p-8 relative overflow-hidden min-h- md:min-h- flex flex-col justify-between"
             style={{ backgroundImage: `url('/fondotarjeta.jpg')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-black/65" />
          <div className="relative z-10">
            <p className="font-black tracking-[0.2em] text-white/50 text-">UNIDAD</p>
            <p className="font-black italic text-5xl md:text-6xl mt-1 leading-[0.9]"><span className="text-red-600">1X</span> <span className="text-white">STICKERS</span></p>
            <div className="mt-8">
              <p className="font-black tracking-[0.2em] text-white/30 text-">PRECIO</p>
              <p className="font-black italic text-4xl mt-1 text-white">$3.000</p>
            </div>
          </div>
          <button onClick={() => openCart(1)} className="relative z-10 w-full mt-auto bg-white text-black rounded-full py-4 font-black italic text-sm hover:bg-zinc-200 active:scale-[0.98]">COMPRAR STICKER</button>
        </div>
      </div>

      {/* CARD X4 */}
      <div className="relative w-full max-w- md:max-w-none rounded-2xl p-[1.5px] bg-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.25)] overflow-visible md:scale-[1.05]">
        <div className="absolute top-5 -right-2 md:-right-12 z-20 flex flex-col gap-1.5 items-start scale-[0.9] md:scale-100">
          <span className="bg-yellow-400/10 backdrop-blur-xl text-yellow-400 border border-yellow-400/20 text- font-black px-3 py-1.5 rounded-full tracking-widest flex items-center gap-1">⭐ PACK MÁS VENDIDO</span>
          <span className="bg-white/[0.06] backdrop-blur-xl border border-white/10 text-white/70 text- font-black px-3 py-1.5 rounded-full tracking-widest">AHORRA $2.000</span>
        </div>
        <div className="rounded-2xl bg-black p-7 md:p-8 relative overflow-hidden min-h- md:min-h- flex flex-col justify-between"
             style={{ backgroundImage: `url('/fondotarjeta.jpg')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-black/65" />
          <div className="relative z-10 mt-4 md:mt-0">
            <p className="font-black tracking-[0.2em] text-white/50 text-">PACK X4</p>
            <p className="font-black italic text-5xl md:text-6xl mt-1 leading-[0.9]"><span className="text-yellow-400">4X</span> <span className="text-white">STICKERS</span></p>
            <div className="mt-8">
              <p className="font-black tracking-[0.2em] text-white/30 text-">PRECIO</p>
              <p className="font-black italic text-4xl mt-1 text-white">$10.000</p>
            </div>
          </div>
          <button onClick={() => openCart(4)} className="relative z-10 w-full mt-auto bg-yellow-400 text-black rounded-full py-4 font-black italic text-sm hover:bg-yellow-300 shadow-[0_0_20px_rgba(250,204,21,0.4)] active:scale-[0.98]">COMPRAR PACK X4 →</button>
        </div>
      </div>
    </div>
  </div>

  {/* MODAL - FIX PC CHICO */}
  {cartOpen && (
  <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[9999] flex items-center justify-center p-4" onClick={() => setCartOpen(false)}>
    <div 
  style={{ width: 'min(92vw, 360px)' }}
  className="bg-[#0a0a0a] border border-white/10 text-white rounded-[20px] relative shadow-[0_0_50px_rgba(225,6,0,0.3)] overflow-hidden shrink-0" 
  onClick={e => e.stopPropagation()}
>
      <div className="h- w-full bg-gradient-to-r from-red-600 via-yellow-400 to-red-600" />
      
      <button onClick={() => setCartOpen(false)} className="absolute top-3 right-3 w-7 h-7 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full grid place-items-center font-black text-">✕</button>

      <div className="flex flex-col items-center pt-5 pb-3">
        <img src="/BB.png" alt="Balladares Motors" className="h-10 w-auto object-contain" />
        <div className="mt-2 flex items-center gap-2">
          <div className="w-6 h- bg-yellow-400" />
          
          <div className="w-6 h- bg-yellow-400" />
        </div>
      </div>

      <div className="px-4 pb-4">
        <h3 className="font-black italic text-center text- leading-[0.9] tracking-tighter">ESTAS LISTO PARA<br /><span className="text-red-600">GANAR!</span></h3>

        {(() => {
          const { subtotalSinDescuento, total, descuento, precioUnitario } = calcularTotal(cartQty);
          return (
            <>
              <div className="mt-4 bg-zinc-900 border border-white/5 rounded-xl overflow-hidden divide-y divide-white/5">
                <div className="flex items-center justify-between p-3 gap-2">
  <span className="font-black italic text-[11px] tracking-widest">STICKERS</span>
  <div className="flex items-center gap-1">
    <button onClick={() => setCartQty(q => Math.max(1, q - 1))} className="w-8 h-8 bg-black border border-white/20 rounded-lg grid place-items-center text-[14px] font-black text-white shrink-0">−</button>
    <input type="number" inputMode="numeric" value={cartQty} onChange={(e) => {const v=parseInt(e.target.value); if(!isNaN(v)) setCartQty(Math.max(1,Math.min(1000,v)))}} className="w-14 h-8 bg-white text-black rounded-lg text-center font-black text-[14px] outline-none shrink-0" />
    <button onClick={() => setCartQty(q => Math.min(1000, q + 1))} className="w-8 h-8 bg-black border border-white/20 rounded-lg grid place-items-center text-[14px] font-black text-white shrink-0">+</button>
  </div>

                </div>
                <div className="flex justify-between p-2.5 px-3 text-"><span className="text-white/40 font-bold">Subtotal</span><span className="font-bold">${subtotalSinDescuento.toLocaleString('es-CL')}</span></div>
                {descuento > 0 && <div className="flex justify-between p-2.5 px-3 text-"><span className="text-white/40 font-bold">Descuento</span><span className="font-black text-green-400">-${descuento.toLocaleString('es-CL')}</span></div>}
                <div className="flex justify-between p-2.5 px-3 font-black text- bg-white/[0.04]"><span>TOTAL</span><span className="text-yellow-400">${total.toLocaleString('es-CL')}</span></div>
              </div>

              <button onClick={goToCheckout} className="w-full mt-3 bg-red-600 hover:bg-white hover:text-black text-white rounded-full py-3.5 font-black italic text- tracking-widest transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                ⚡ PAGAR AHORA →
              </button>
            </>
          )
        })()}
      </div>
    </div>
  </div>
)}
{/* ===== FOOTER LEGAL ELEGANTE ===== */}
<footer className="w-full bg-black border-t border-white/10 pt-10 pb-12 px-4">
  <div className="max-w-4xl mx-auto flex flex-col items-center">
    
    {/* Titulo */}
    <div className="flex items-center gap-3 mb-1">
      <div className="w-10 h- bg-yellow-400/60" />
      <span className="bg-yellow-400 text-black font-black text- tracking-[0.35em] px-3 py-1 rounded-full">DOCUMENTOS OFICIALES</span>
      <div className="w-10 h- bg-yellow-400/60" />
    </div>
    <h3 className="font-black italic text-2xl md:text-3xl tracking-tighter text-white text-center leading-none">
      <span className="text-yellow-400">PREMIOS BALLADARES</span>
    </h3>
    <p className="text-white/30 text- font-bold tracking-[0.25em] mt-2 uppercase">Transparencia total • Revisa todo antes de comprar</p>

    {/* Grid 4 docs */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-7 w-full">
      {[
        { title: "BASES", sub: "Premios Balladares", href: "/BasesPremiosBalladares.pdf", icon: "🏆", hot: true },
        { title: "TÉRMINOS", sub: "Términos de Servicio", href: "/TerminosdeServicio.pdf", icon: "§", hot: false },
        { title: "REEMBOLSO", sub: "Política de Reembolso", href: "/PoliticadeReembolso.pdf", icon: "↩", hot: false },
        { title: "PRIVACIDAD", sub: "Política de Privacidad", href: "/PoliticadePrivacidad.pdf", icon: "🔒", hot: false },
      ].map((doc) => (
        <a
          key={doc.title}
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group relative bg-zinc-950 border ${doc.hot ? 'border-yellow-400/40 shadow-[0_0_25px_rgba(250,204,21,0.12)]' : 'border-white/10 hover:border-white/30'} rounded-2xl p-4 flex flex-col gap-3 hover:-translate-y-1 transition-all duration-300`}
        >
          {doc.hot && <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-black font-black text- tracking-[0.2em] px-2.5 py-0.5 rounded-full whitespace-nowrap">MÁS LEÍDO</span>}
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 bg-white/5 group-hover:bg-yellow-400 group-hover:text-black rounded-full grid place-items-center text- transition-all">{doc.icon}</div>
            <span className="text-white/20 group-hover:text-yellow-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-">↗</span>
          </div>
          <div>
            <div className="font-black italic text- tracking-wide leading-none">{doc.title}</div>
            <div className="text-white/40 text- font-bold mt-1 leading-tight">{doc.sub}</div>
          </div>
          <div className="text- font-black tracking-[0.2em] text-white/30 group-hover:text-white transition-all">VER PDF →</div>
        </a>
      ))}
    </div>

    {/* Bottom */}
    <div className="mt-7 flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center">
      <img src="/BB.png" alt="Balladares" className="h-5 w-auto opacity-40" />
      <span className="text-white/20 text- tracking-[0.2em] font-bold">BALLADARES SPA © 2026 — CONCEPCIÓN, BÍO BÍO • TODOS LOS DERECHOS RESERVADOS</span>
    </div>
  </div>
</footer>

</section>



<div ref={waRef} className="fixed bottom-6 right-6 flex flex-col items-end gap-3" style={{ zIndex: 9999 }}>  {waMenuOpen && (
    <div className="bg-black border-2 border-white/10 rounded-2xl overflow-hidden shadow-[8px_8px_0px_black] min-w-">
      <div className="bg-white text-black text- font-black tracking-[0.3em] px-4 py-2">ELIGE UN WHATSAPP</div>
      {WHATSAPPS.map((w) => (
  <a
    key={w.label}
    href={`https://wa.me/${w.num}?text=${encodeURIComponent(w.msg)}`}
    target="_blank"
    onClick={() => setWaMenuOpen(false)}
    className="flex items-center gap-3 px-4 py-3.5 hover:bg-[#25D366] group border-b border-white/5 last:border-0 transition"
  >
    <div className="w-8 h-8 bg-white/10 group-hover:bg-black rounded-full flex items-center justify-center text-[16px] shrink-0">
      {w.icon}
    </div>
    <span className="text-white group-hover:text-black font-black text-[13px] tracking-wide flex-1 text-left">
      {w.label}
    </span>
    <span className="text-white/20 group-hover:text-black text-xs">→</span>
  </a>
))}
    </div>
  )}

  <div className="flex flex-row gap-3 items-center">
    <a href={INSTAGRAM} target="_blank" className="w- h- bg-white rounded-full flex items-center justify-center border- border-black shadow-[5px_5px_0px_black] hover:scale-110 transition">
    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" className="w-11 h-11 object-contain" alt="IG" />
  </a>
    <button onClick={() => setWaMenuOpen(!waMenuOpen)} className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center border-2 border-black shadow-[4px_4px_0px_black] hover:scale-110 transition">
<img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-12 h-12 object-contain" alt="WA" />
    </button>
  </div>
</div>
    </div>
  )
}