import { verifyTeacher } from "@/lib/teacherServer";

export const dynamic = "force-dynamic";

/** GET /api/teacher/check : statut du compte prof (approved, pending, rejected, none, invalid). */
export async function GET(req: Request) {
  const result = await verifyTeacher(req);
  return Response.json(result, { headers: { "Cache-Control": "no-store" } });
}
