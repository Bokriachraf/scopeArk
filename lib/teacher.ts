/**
 * Compte professeur ScopeArk : authentification déléguée à auth-service (SSO de Codalog).
 * Le statut « approuvé » vient du rôle `formateur`, attribué par un admin Codalog.
 */

export type TeacherStatus = "approved" | "pending" | "rejected" | "none";

export interface TeacherSession {
  token: string;
  name: string;
  email: string;
}

const KEY = "scopeark:teacher";

/** Adresse de l'auth-service (ex. https://auth-service.onrender.com). */
export const AUTH_URL = (process.env.NEXT_PUBLIC_AUTH_URL ?? "").replace(/\/$/, "");

// ---------- Session (navigateur) ----------

export function loadSession(): TeacherSession | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as TeacherSession;
    return s?.token ? s : null;
  } catch {
    return null;
  }
}

export function saveSession(s: TeacherSession) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

// ---------- Statut ----------

interface UserLike {
  roles?: { codalog?: string | null } | null;
  isAdmin?: boolean;
  profRequest?: string | { status?: string | null } | null;
}

/** Déduit le statut professeur d'un utilisateur renvoyé par auth-service. */
export function statusFromUser(u: UserLike): TeacherStatus {
  if (u.isAdmin || u.roles?.codalog === "formateur" || u.roles?.codalog === "admin") {
    return "approved";
  }
  const req = typeof u.profRequest === "string" ? u.profRequest : u.profRequest?.status;
  if (req === "approved") return "approved";
  if (req === "pending") return "pending";
  if (req === "rejected") return "rejected";
  return "none";
}

// ---------- Appels auth-service ----------

async function post(path: string, body: unknown, token?: string) {
  const res = await fetch(`${AUTH_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, data };
}

export async function signIn(email: string, password: string): Promise<TeacherStatus> {
  const r = await post("/api/auth/signin", { email, password });
  if (!r.ok) throw new Error(r.data?.message || "Connexion impossible.");
  saveSession({ token: r.data.token, name: r.data.name, email: r.data.email });
  return statusFromUser(r.data);
}

/** Crée un compte « demande professeur » (en attente de validation par un admin Codalog). */
export async function registerTeacher(name: string, email: string, password: string) {
  const r = await post("/api/auth/register", {
    name,
    email,
    password,
    source: "scopeark-prof",
  });
  if (!r.ok) throw new Error(r.data?.message || "Création de la demande impossible.");
}

/** Un compte existant demande l'accès professeur. */
export async function requestAccess(token: string): Promise<TeacherStatus> {
  const r = await post("/api/auth/prof-request", {}, token);
  if (!r.ok) throw new Error(r.data?.message || "Demande impossible.");
  return statusFromUser({ profRequest: r.data?.profRequest });
}
