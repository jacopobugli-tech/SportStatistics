export type Course = "25 m" | "50 m";
export type Stroke = "Stile libero" | "Dorso" | "Rana" | "Farfalla" | "Misti";
export type ResultStatus = "Demo" | "Verificato" | "Da verificare";

export type SwimResult = {
  id: string;
  athlete: string;
  country: string;
  event: string;
  distance: number;
  stroke: Stroke;
  course: Course;
  time: string;
  timeMs: number;
  date: string;
  venue: string;
  competition: string;
  status: ResultStatus;
  source: string;
};

export const results: SwimResult[] = [
  { id: "demo-1", athlete: "Atleta dimostrativo A", country: "ITA", event: "50 m Stile libero", distance: 50, stroke: "Stile libero", course: "25 m", time: "21.80", timeMs: 21800, date: "2026-11-15", venue: "Riccione", competition: "Meeting dimostrativo", status: "Demo", source: "Dati illustrativi" },
  { id: "demo-2", athlete: "Atleta dimostrativo B", country: "ITA", event: "100 m Dorso", distance: 100, stroke: "Dorso", course: "25 m", time: "52.40", timeMs: 52400, date: "2026-11-15", venue: "Riccione", competition: "Meeting dimostrativo", status: "Demo", source: "Dati illustrativi" },
  { id: "demo-3", athlete: "Atleta dimostrativo C", country: "ITA", event: "200 m Misti", distance: 200, stroke: "Misti", course: "50 m", time: "2:01.35", timeMs: 121350, date: "2026-10-22", venue: "Roma", competition: "Gara dimostrativa", status: "Demo", source: "Dati illustrativi" },
  { id: "demo-4", athlete: "Atleta dimostrativo D", country: "ITA", event: "100 m Rana", distance: 100, stroke: "Rana", course: "50 m", time: "1:08.20", timeMs: 68200, date: "2026-10-22", venue: "Roma", competition: "Gara dimostrativa", status: "Demo", source: "Dati illustrativi" },
  { id: "demo-5", athlete: "Atleta dimostrativo E", country: "ITA", event: "100 m Farfalla", distance: 100, stroke: "Farfalla", course: "25 m", time: "53.10", timeMs: 53100, date: "2026-11-15", venue: "Riccione", competition: "Meeting dimostrativo", status: "Demo", source: "Dati illustrativi" },
  { id: "demo-6", athlete: "Atleta dimostrativo F", country: "ITA", event: "400 m Stile libero", distance: 400, stroke: "Stile libero", course: "50 m", time: "4:02.70", timeMs: 242700, date: "2026-10-22", venue: "Roma", competition: "Gara dimostrativa", status: "Demo", source: "Dati illustrativi" }
];
