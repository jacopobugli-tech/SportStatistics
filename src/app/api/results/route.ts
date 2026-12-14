import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { Course, ResultStatus, Stroke } from "@prisma/client";

const querySchema = z.object({
  course: z.enum(["SC_25", "LC_50"]).optional(),
  stroke: z.nativeEnum(Stroke).optional(),
  distance: z.coerce.number().int().positive().max(1500).optional(),
  status: z.enum(["VERIFIED", "PENDING", "REJECTED", "ALL"]).default("VERIFIED"),
  limit: z.coerce.number().int().min(1).max(100).default(50)
});

export async function GET(request: NextRequest) {
  const parsed = querySchema.safeParse(
    Object.fromEntries(request.nextUrl.searchParams.entries())
  );

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid query parameters", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { course, stroke, distance, status, limit } = parsed.data;

  try {
    const results = await prisma.result.findMany({
      where: {
        status: status === "ALL" ? undefined : (status as ResultStatus),
        event: {
          course: course as Course | undefined,
          stroke,
          distance
        }
      },
      include: {
        athlete: true,
        event: { include: { competition: true } },
        source: true
      },
      orderBy: [{ timeMs: "asc" }, { raceDate: "desc" }],
      take: limit
    });

    return NextResponse.json({
      data: results,
      meta: { count: results.length, statusFilter: status }
    });
  } catch {
    return NextResponse.json(
      { error: "Database unavailable. Check DATABASE_URL and run Prisma migrations." },
      { status: 503 }
    );
  }
}
