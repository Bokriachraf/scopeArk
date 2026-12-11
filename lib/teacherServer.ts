import { statusFromUser } from "./teacher";
import type { TeacherStatus } from "./teacher";

export type TeacherCheck =
  | { status: TeacherStatus; name?: string; email?: string }
  | { status: "invalid" } // jeton absent, expiré ou refusé
  | { status: "unavailable" }; // auth-service injoignable (peut être en veille)

/**
 * Vérifie le jeton prof auprès d'auth-service (GET /api/auth/me) : le rôle est lu à la
 * source, il ne dépend donc pas de ce que le navigateur prétend. Serveur uniquement.
 */
export async function verifyTeacher(req: Request): Promise<TeacherCheck> {
  const auth = req.headers.get("authorization");
  const base = (process.env.NEXT_PUBLIC_AUTH_URL ?? "").replace(/\/$/, "");
  if (!auth || !base) return { status: "invalid" };

  try {
    const res = await fetch(`${base}/api/auth/me`, {
      headers: { Authorization: auth },
      cache: "no-store",
      signal: AbortSignal.timeout(25000), // laisse le temps à Render de sortir de veille
    });
    if (res.status === 401 || res.status === 403 || res.status === 404) {
      return { status: "invalid" };
    }
    if (!res.ok) return { status: "unavailable" };
    const u = await res.json();
    return { status: statusFromUser(u), name: u.name, email: u.email };
  } catch {
    return { status: "unavailable" };
  }
}
