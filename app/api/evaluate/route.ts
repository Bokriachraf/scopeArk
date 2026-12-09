import { buildReport } from "@/lib/analysis";
import { createHandoff } from "@/lib/handoff";
import { bandForAge } from "@/lib/meta";
import type { AnswerInput, Country } from "@/lib/types";

export const dynamic = "force-dynamic";

const COUNTRIES: Country[] = ["standard", "canada", "france"];

/**
 * POST /api/evaluate : corrige et analyse les réponses.
 * Rien n'est stocké : le rapport est calculé puis renvoyé.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  const b = body as {
    testId?: unknown;
    country?: unknown;
    age?: unknown;
    name?: unknown;
    answers?: unknown;
  };

  // Compatibilité : ancien format { age } => test par tranche d'âge
  let testId = typeof b.testId === "string" ? b.testId : "";
  if (!testId && typeof b.age === "number") {
    const band = bandForAge(b.age);
    if (band) testId = `age-${band}`;
  }

  if (!testId || !Array.isArray(b.answers) || b.answers.length > 60) {
    return Response.json({ error: "Données invalides." }, { status: 400 });
  }

  const answers: AnswerInput[] = b.answers.map((a: Record<string, unknown>) => ({
    questionId: String(a?.questionId ?? ""),
    optionId: typeof a?.optionId === "string" ? a.optionId : null,
    ms: Number(a?.ms) || 0,
    changes: Number(a?.changes) || 0,
  }));

  try {
    const report = buildReport({
      testId,
      country: COUNTRIES.includes(b.country as Country) ? (b.country as Country) : undefined,
      age: typeof b.age === "number" ? b.age : undefined,
      name: typeof b.name === "string" ? b.name.slice(0, 60) : undefined,
      answers,
    });
    const handoff = createHandoff(report);
    if (handoff) report.handoff = handoff;
    return Response.json(report, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Test inconnu." }, { status: 400 });
  }
}
