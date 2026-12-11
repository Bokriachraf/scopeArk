import { verifyTeacher } from "@/lib/teacherServer";
import { isValidRoomCode, makeProof } from "@/lib/roomProof";

export const dynamic = "force-dynamic";
export const maxDuration = 30; // l'appel à auth-service peut réveiller Render

/**
 * POST /api/room/proof { code } : preuve de présence du prof pour cette salle.
 * Réservé aux comptes professeur approuvés par un admin Codalog.
 */
export async function POST(req: Request) {
  let body: { code?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }
  if (!isValidRoomCode(body.code)) {
    return Response.json({ error: "Code de salle invalide." }, { status: 400 });
  }

  const teacher = await verifyTeacher(req);
  if (teacher.status !== "approved") {
    return Response.json({ error: "Accès professeur requis.", status: teacher.status }, { status: 403 });
  }

  const proof = makeProof(body.code);
  if (!proof) {
    return Response.json({ error: "SCOPEARK_ROOM_SECRET n'est pas configuré." }, { status: 500 });
  }
  return Response.json({ proof }, { headers: { "Cache-Control": "no-store" } });
}
