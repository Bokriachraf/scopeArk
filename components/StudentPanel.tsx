"use client";

import { useEffect, useRef, useState } from "react";
import TestSelector from "./TestSelector";
import type { StartPayload } from "./TestSelector";
import TestRunner from "./TestRunner";
import type { Profile } from "./TestRunner";
import ReportView from "./ReportView";
import type { LiveProgress, Report } from "@/lib/types";
import type { RoomApi } from "@/lib/useRoomChannel";

export default function StudentPanel({
  code,
  room,
  profVerified,
}: {
  code: string;
  room: RoomApi;
  /** Un professeur dont la preuve de présence a été vérifiée par le serveur est dans la salle. */
  profVerified: boolean;
}) {
  const prefix = `scopeark:room:${code}`;
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const lastProgress = useRef<LiveProgress | null>(null);
  const reportRef = useRef<Report | null>(null);

  // Restaure l'état après un rafraîchissement
  useEffect(() => {
    try {
      const p = sessionStorage.getItem(`${prefix}:profile`);
      if (p) {
        const parsed = JSON.parse(p) as Profile;
        if (parsed.testId) setProfile(parsed); // ignore l'ancien format (avant le choix du pays)
      }
      const r = sessionStorage.getItem(`${prefix}:report`);
      if (r) {
        const parsed = JSON.parse(r) as Report;
        reportRef.current = parsed;
        setReport(parsed);
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, [prefix]);

  // Le prof qui arrive en retard demande l'état : on le lui renvoie
  useEffect(
    () =>
      room.subscribe("status-request", () => {
        if (lastProgress.current) room.send("progress", lastProgress.current);
        if (reportRef.current) {
          const { handoff: _handoff, ...pourLeProf } = reportRef.current;
          room.send("report", { report: pourLeProf });
        }
      }),
    [room.subscribe, room.send]
  );

  function start(p: StartPayload) {
    sessionStorage.setItem(`${prefix}:profile`, JSON.stringify(p));
    setProfile(p);
  }

  function handleProgress(p: LiveProgress) {
    lastProgress.current = p;
    room.send("progress", p);
  }

  function handleFinish(r: Report) {
    sessionStorage.setItem(`${prefix}:report`, JSON.stringify(r));
    reportRef.current = r;
    setReport(r);
    // Le résumé signé pour Codalog reste chez l'élève : le prof n'en a pas besoin
    const { handoff: _handoff, ...pourLeProf } = r;
    room.send("report", { report: pourLeProf });
    if (profile) {
      const done: LiveProgress = {
        ...(lastProgress.current ?? {
          name: profile.name || undefined,
          contexte: r.contexte,
          index: r.score.total - 1,
          total: r.score.total,
          statement: "",
          answered: r.score.total,
        }),
        finished: true,
      };
      lastProgress.current = done;
      room.send("progress", done);
    }
  }

  if (!ready) return <p>Chargement…</p>;

  // Pas de test sans le professeur : on attend sa présence (vérifiée par le serveur)
  if (!profile && !profVerified) {
    return (
      <div>
        <h2 style={{ marginTop: 0 }}>Bienvenue !</h2>
        <div className="note">
          <strong>En attente de ton prof…</strong> Le test commence dès qu'il est présent dans la
          salle. En attendant, tu peux déjà écrire sur le tableau.
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div>
        <h2 style={{ marginTop: 0 }}>Bienvenue !</h2>
        <p>
          Tu peux écrire sur le tableau pendant le test : ton prof voit ce que tu écris en direct.
        </p>
        <TestSelector onStart={start} />
      </div>
    );
  }

  if (report) {
    return (
      <div>
        <div className="note">Test terminé. Ton prof voit aussi ce rapport.</div>
        <ReportView report={report} embedded showCta />
      </div>
    );
  }

  return (
    <>
      {!profVerified && (
        <div className="note">
          Ton prof n'est pas connecté pour le moment. Tu peux continuer le test.
        </div>
      )}
      <TestRunner
        profile={profile}
        storagePrefix={prefix}
        onProgress={handleProgress}
        onFinish={handleFinish}
      />
    </>
  );
}
