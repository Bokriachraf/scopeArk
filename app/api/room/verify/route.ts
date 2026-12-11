import { checkProof, isValidRoomCode } from "@/lib/roomProof";

export const dynamic = "force-dynamic";

/** POST /api/room/verify { code, proof } : la preuve de présence du prof est-elle valide ? */
export async function POST(req: Request) {
  let body: { code?: unknown; proof?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ valid: false }, { status: 400 });
  }
  const valid = isValidRoomCode(body.code) && checkProof(body.code, body.proof);
  return Response.json({ valid }, { headers: { "Cache-Control": "no-store" } });
}
