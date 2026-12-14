import { z } from "zod";

const timePattern = /^(?:(\d{1,2}):)?([0-5]?\d)\.(\d{2,3})$/;

export const importRowSchema = z.object({
  athlete_name: z.string().trim().min(2).max(120),
  country_code: z.string().trim().regex(/^[A-Z]{3}$/),
  event_distance: z.coerce.number().int().positive().max(1500),
  stroke: z.enum(["FREESTYLE", "BACKSTROKE", "BREASTSTROKE", "BUTTERFLY", "MEDLEY"]),
  course: z.enum(["SC_25", "LC_50"]),
  time: z.string().regex(timePattern, "Use SS.hh or M:SS.hh format"),
  race_date: z.string().date(),
  competition: z.string().trim().min(2).max(160),
  venue: z.string().trim().max(160).optional().or(z.literal("")),
  source_name: z.string().trim().min(2).max(120),
  source_url: z.string().url().optional().or(z.literal("")),
  round: z.enum(["HEAT", "SEMIFINAL", "FINAL", "TIME_TRIAL"]).default("FINAL")
});

export type ImportRow = z.infer<typeof importRowSchema>;

export function timeToMilliseconds(value: string): number {
  const match = value.match(timePattern);
  if (!match) throw new Error("Invalid swimming time");
  const minutes = Number(match[1] ?? 0);
  const seconds = Number(match[2]);
  const fraction = Number(match[3].padEnd(3, "0"));
  return minutes * 60_000 + seconds * 1_000 + fraction;
}
