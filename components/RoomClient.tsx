"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Whiteboard from "./Whiteboard";
import TeacherPanel from "./TeacherPanel";
import StudentPanel from "./StudentPanel";
import { realtimeConfigured } from "@/lib/realtime";
import { useRoomChannel } from "@/lib/useRoomChannel";
import type { Role } from "@/lib/useRoomChannel";
import { loadSession } from "@/lib/teacher";

type View = "both" | "board" | "side";

const STATUS_LABEL = {
  connecting: "Connexion…",
  connected: "Connecté",
  error: "Hors ligne",
} as const;

/** Le prof renouvelle sa preuve de présence avant son expiration (3 minutes). */
const PROOF_REFRESH_MS = 60 * 1000;

export default function RoomClient({ code }: { code: string }) {
  const valid = /^[a-z0-9]{6,32}$/i.test(code);
  if (!valid) {
    return (
      <main className="page narrow">
        <h1>Salle introuvable</h1>
        <p>Le code de salle n'est pas valide. Demande un nouveau lien à ton prof.</p>
        <div className="actions">
          <Link href="/" className="btn-link">
            Accueil
          </Link>
        </div>
      </main>
    );
  }
  if (!realtimeConfigured()) {
    return (
      <main className="page narrow">
        <h1>Tableau partagé non configuré</h1>
        <p>
          Le service temps réel (Supabase, gratuit) n'est pas configuré. Ajoute{" "}
          <code>NEXT_PUBLIC_SUPABASE_URL</code> et <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> dans{" "}
          <code>.env.local</code> (voir <code>.env.example</code>), puis redémarre l'application.
        </p>
      </main>
    );
  }
  return <RoomEntry code={code} />;
}

type Entry =
  | { phase: "checking" }
  | { phase: "ready"; role: Role; token: string | null; proof: string | null };

/**
 * Détermine le rôle AVANT d'entrer dans la salle : prof seulement si la session
 * contient un compte professeur validé (vérifié par le serveur), élève sinon.
 */
function RoomEntry({ code }: { code: string }) {
  const [entry, setEntry] = useState<Entry>({ phase: "checking" });

  useEffect(() => {
    let cancelled = false;
    const eleve: Entry = { phase: "ready", role: "eleve", token: null, proof: null };

    async function resolve() {
      const session = loadSession();
      if (!session) {
        if (!cancelled) setEntry(eleve);
        return;
      }
      try {
        const res = await fetch("/api/room/proof", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.token}` },
          body: JSON.stringify({ code }),
        });
        if (!res.ok) throw new Error();
        const { proof } = (await res.json()) as { proof: string };
        if (!cancelled) setEntry({ phase: "ready", role: "prof", token: session.token, proof });
      } catch {
        if (!cancelled) setEntry(eleve);
      }
    }
    resolve();
    return () => {
      cancelled = true;
    };
  }, [code]);

  if (entry.phase === "checking") {
    return (
      <main className="page narrow">
        <p>Entrée dans la salle…</p>
        <p className="small">
          Si le service de connexion était en veille, cela peut prendre une trentaine de secondes.
        </p>
      </main>
    );
  }
  return <Room code={code} role={entry.role} token={entry.token} initialProof={entry.proof} />;
}

function Room({
  code,
  role,
  token,
  initialProof,
}: {
  code: string;
  role: Role;
  token: string | null;
  initialProof: string | null;
}) {
  const [proof, setProof] = useState<string | null>(initialProof);
  const room = useRoomChannel(code, role, proof);
  const [view, setView] = useState<View>("both");
  const [profVerified, setProfVerified] = useState(role === "prof");

  // Prof : renouvelle sa preuve de présence chaque minute
  useEffect(() => {
    if (role !== "prof" || !token) return;
    const id = setInterval(async () => {
      try {
        const res = await fetch("/api/room/proof", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ code }),
        });
        if (res.ok) setProof(((await res.json()) as { proof: string }).proof);
      } catch {
        /* on réessaiera à la prochaine minute */
      }
    }, PROOF_REFRESH_MS);
    return () => clearInterval(id);
  }, [role, token, code]);

  // Élève : fait vérifier par le serveur la preuve publiée par le prof
  const proofsKey = room.profProofs.join("|");
  useEffect(() => {
    if (role === "prof") return;
    let cancelled = false;
    (async () => {
      for (const p of room.profProofs) {
        try {
          const res = await fetch("/api/room/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code, proof: p }),
          });
          const d = (await res.json()) as { valid?: boolean };
          if (d.valid) {
            if (!cancelled) setProfVerified(true);
            return;
          }
        } catch {
          /* essai suivant */
        }
      }
      if (!cancelled) setProfVerified(false);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, code, proofsKey]);

  const profOnline = role === "prof" || profVerified;

  return (
    <div className="room">
      <header className="room-bar">
        <strong>ScopeArk · Salle {code}</strong>
        <span className="badge">{role === "prof" ? "Prof" : "Élève"}</span>
        <span>
          <span className={`dot ${room.status}`} />
          {STATUS_LABEL[room.status]}
        </span>
        <span className="small">
          Prof : {profOnline ? "en ligne" : "absent"} · Élève :{" "}
          {role === "eleve" || room.peers.eleve > 0 ? "en ligne" : "absent"}
        </span>
        <span className="spacer" />
        <button className={`tool ${view === "board" ? "selected" : ""}`} onClick={() => setView("board")}>
          Tableau
        </button>
        <button className={`tool ${view === "both" ? "selected" : ""}`} onClick={() => setView("both")}>
          Les deux
        </button>
        <button className={`tool ${view === "side" ? "selected" : ""}`} onClick={() => setView("side")}>
          {role === "prof" ? "Suivi" : "Test"}
        </button>
      </header>

      {room.status === "error" && (
        <div className="note" style={{ margin: "12px 14px" }}>
          Connexion impossible au service temps réel. Vérifie ta connexion et la configuration
          Supabase (Realtime : accès public aux canaux activé), puis recharge la page.
        </div>
      )}

      <div className={`room-grid view-${view}`}>
        <section className="pane board-pane">
          <Whiteboard room={room} role={role} code={code} />
        </section>
        <section className="pane side-pane">
          {role === "prof" ? (
            <TeacherPanel room={room} />
          ) : (
            <StudentPanel code={code} room={room} profVerified={profVerified} />
          )}
        </section>
      </div>
    </div>
  );
}
