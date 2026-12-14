"use client";

import { useMemo, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, CalendarDays, ChevronDown, Clock3, Database, Filter, Medal, Search, Waves, Zap } from "lucide-react";
import { results, type Course, type Stroke } from "@/lib/data";

const strokes: Array<Stroke | "Tutti"> = ["Tutti", "Stile libero", "Dorso", "Rana", "Farfalla", "Misti"];

function StatCard({ label, value, note, icon: Icon }: { label: string; value: string; note: string; icon: typeof Waves }) {
  return <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
    <div className="flex items-center justify-between text-slate-400"><span className="text-sm">{label}</span><Icon size={18} className="text-teal-300" /></div>
    <div className="mt-4 text-3xl font-semibold tracking-tight">{value}</div>
    <div className="mt-2 text-xs text-slate-500">{note}</div>
  </div>;
}

export default function Dashboard() {
  const [course, setCourse] = useState<Course | "Tutte">("Tutte");
  const [stroke, setStroke] = useState<Stroke | "Tutti">("Tutti");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => results.filter((r) =>
    (course === "Tutte" || r.course === course) &&
    (stroke === "Tutti" || r.stroke === stroke) &&
    (r.athlete.toLowerCase().includes(query.toLowerCase()) || r.event.toLowerCase().includes(query.toLowerCase()))
  ).sort((a, b) => a.timeMs - b.timeMs), [course, stroke, query]);
  const demo = results.every(r => r.status === "Demo");

  return <main className="mx-auto min-h-screen max-w-[1440px] px-5 py-7 md:px-10 md:py-10">
    <header className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-300 text-slate-950"><Waves size={26}/></div>
        <div><div className="text-xl font-bold tracking-tight">SPORT<span className="text-teal-300">STATISTICS</span></div><div className="mt-1 text-[10px] tracking-[.28em] text-slate-500">SWIMMING INTELLIGENCE</div></div>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <span className="rounded-full border border-teal-300/30 bg-teal-300/10 px-3 py-2 text-teal-200"><span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-teal-300"/> DEMO ENVIRONMENT</span>
        <span className="text-slate-500">MVP · v0.1.0</span>
      </div>
    </header>

    <section className="py-9">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div><div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[.22em] text-teal-300"><Activity size={14}/> Swimming performance hub</div>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">Every swim. <span className="text-teal-300">Every result.</span></h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400">Risultati, prestazioni e classifiche in un unico spazio. La piattaforma è predisposta per collegare fonti ufficiali e verificare ogni performance.</p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-xs text-slate-300"><CalendarDays size={15} className="text-teal-300"/> Stagione 2026 / 2027</div>
      </div>
      {demo && <div className="mt-7 flex items-start gap-3 rounded-xl border border-amber-300/20 bg-amber-300/[.06] p-4 text-sm text-amber-100"><Zap size={17} className="mt-0.5 shrink-0 text-amber-300"/><div><strong>Dati dimostrativi.</strong> I nomi e i tempi mostrati in questa versione servono solo a testare l'interfaccia: non sono risultati ufficiali né record.</div></div>}
    </section>

    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Prestazioni caricate" value={String(results.length).padStart(2, "0")} note="Dataset dimostrativo" icon={Clock3}/>
      <StatCard label="Specialità" value="05" note="Stile · Dorso · Rana · Farfalla · Misti" icon={Waves}/>
      <StatCard label="Tipi di vasca" value="02" note="Short course 25 m · Long course 50 m" icon={Activity}/>
      <StatCard label="Fonti verificate" value="00" note="In attesa di integrazione ufficiale" icon={Database}/>
    </section>

    <section className="mt-10 grid gap-6 xl:grid-cols-[1.65fr_1fr]">
      <div className="rounded-2xl border border-white/10 bg-white/[.035] p-5 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><div className="text-xs uppercase tracking-[.2em] text-slate-500">Performance database</div><h2 className="mt-2 text-xl font-semibold">Risultati recenti</h2></div><span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-400">{filtered.length} risultati</span></div>
        <div className="mt-6 grid gap-3 md:grid-cols-[1fr_160px_170px]">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/40 px-3"><Search size={16} className="text-slate-500"/><input aria-label="Cerca atleta o gara" value={query} onChange={e => setQuery(e.target.value)} placeholder="Cerca atleta o gara..." className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-600"/></div>
          <div className="relative"><select aria-label="Seleziona vasca" value={course} onChange={e => setCourse(e.target.value as Course | "Tutte")} className="w-full appearance-none rounded-lg border border-white/10 bg-slate-950/40 px-3 py-3 text-sm text-slate-300 outline-none"><option value="Tutte">Tutte le vasche</option><option>25 m</option><option>50 m</option></select><ChevronDown size={15} className="pointer-events-none absolute right-3 top-3.5 text-slate-500"/></div>
          <div className="relative"><select aria-label="Seleziona stile" value={stroke} onChange={e => setStroke(e.target.value as Stroke | "Tutti")} className="w-full appearance-none rounded-lg border border-white/10 bg-slate-950/40 px-3 py-3 text-sm text-slate-300 outline-none">{strokes.map(s => <option key={s}>{s}</option>)}</select><ChevronDown size={15} className="pointer-events-none absolute right-3 top-3.5 text-slate-500"/></div>
        </div>
        <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="border-b border-white/10 text-[10px] uppercase tracking-[.16em] text-slate-500"><tr><th className="py-3 font-medium">Atleta / Gara</th><th className="py-3 font-medium">Vasca</th><th className="py-3 font-medium">Tempo</th><th className="py-3 font-medium">Data / Sede</th><th className="py-3 font-medium">Stato</th></tr></thead><tbody>{filtered.map((r, i) => <tr key={r.id} className="border-b border-white/[.06] last:border-0"><td className="py-4 pr-3"><div className="font-medium text-slate-100">{r.athlete}</div><div className="mt-1 text-xs text-slate-500">{r.event} · {r.country}</div></td><td className="py-4 text-slate-300">{r.course}</td><td className="py-4 font-mono font-semibold text-teal-200">{r.time}</td><td className="py-4 text-xs text-slate-400">{new Date(r.date + "T12:00:00").toLocaleDateString("it-IT")}<div className="mt-1 text-slate-600">{r.venue}</div></td><td className="py-4"><span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-2.5 py-1 text-[10px] text-amber-200">{r.status}</span></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="py-12 text-center text-sm text-slate-500">Nessun risultato corrisponde ai filtri selezionati.</div>}</div>
      </div>

      <aside className="space-y-6">
        <div className="rounded-2xl border border-white/10 bg-white/[.035] p-6"><div className="flex items-center justify-between"><div className="text-xs uppercase tracking-[.2em] text-slate-500">Architecture</div><Filter size={17} className="text-teal-300"/></div><h3 className="mt-3 text-lg font-semibold">Una base pronta a crescere</h3><div className="mt-5 space-y-4">{[["01","Official data","Import da fonti autorizzate"],["02","Verification","Controllo identità, gara e tempo"],["03","Rankings","Top 10 · Top 100 · All-time"],["04","Live & graphics","Finali, start list e social export"]].map(([n,t,d]) => <div key={n} className="flex gap-3"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-300/10 font-mono text-xs text-teal-200">{n}</div><div><div className="text-sm font-medium">{t}</div><div className="mt-1 text-xs text-slate-500">{d}</div></div></div>)}</div></div>
        <div className="rounded-2xl border border-teal-300/20 bg-gradient-to-br from-teal-300/10 to-transparent p-6"><div className="flex items-center gap-2 text-teal-200"><Medal size={18}/><span className="text-xs uppercase tracking-[.18em]">Ranking engine</span></div><h3 className="mt-3 text-xl font-semibold">Precision over noise.</h3><p className="mt-2 text-sm leading-6 text-slate-400">Ogni classifica dovrà separare vasca corta e lunga, gestire le prestazioni duplicate e mostrare sempre la provenienza del dato.</p></div>
      </aside>
    </section>
    <footer className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 py-6 text-xs text-slate-600 md:flex-row"><span>© 2026 SportStatistics · Swimming Intelligence</span><span>Built for accurate swimming data.</span></footer>
  </main>;
}
