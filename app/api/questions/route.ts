import type { NextRequest } from "next/server";
import { bandForAge } from "@/lib/meta";
import { getTest, toPublicTest } from "@/lib/catalog/registry";

export const dynamic = "force-dynamic";

/**
 * GET /api/questions?test=std-3sec-math : le test sans ses corrigés.
 * (Ancien paramètre ?age=14 toujours accepté : il désigne le test par tranche d'âge.)
 */
export function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  let id = params.get("test");

  if (!id && params.get("age")) {
    const band = bandForAge(Number(params.get("age")));
    if (band) id = `age-${band}`;
  }

  const test = id ? getTest(id) : undefined;
  if (!test) {
    return Response.json({ error: "Test introuvable." }, { status: 404 });
  }
  return Response.json(toPublicTest(test), { headers: { "Cache-Control": "no-store" } });
}
