"use client";

import { useCallback, useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  AUTH_URL,
  clearSession,
  loadSession,
  registerTeacher,
  requestAccess,
  signIn,
} from "@/lib/teacher";

export interface TeacherInfo {
  name: string;
  token: string;
}

type Phase = "loading" | "login" | "status" | "ok";
type StatusKind = "pending" | "rejected" | "none" | "unavailable";

/**
 * N'affiche son contenu qu'à un professeur dont le compte a été validé par un admin Codalog.
 * Sinon : connexion, demande de compte, ou message d'attente.
 */
export default function TeacherGate({ children }: { children: (t: TeacherInfo) => ReactNode }) {
  const [phase, setPhase] = useState<Phase>("loading");
  const [statusKind, setStatusKind] = useState<StatusKind>("none");
  const [teacher, setTeacher] = useState<TeacherInfo | null>(null);

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  /** Vérifie la session auprès du serveur (le rôle est lu à la source, dans auth-service). */
  const check = useCallback(async () => {
    const s = loadSession();
    if (!s) {
      setPhase("login");
      return;
    }
    setPhase("loading");
    try {
      const res = await fetch("/api/teacher/check", {
        headers: { Authorization: `Bearer ${s.token}` },
      });
      const d = await res.json();
      if (d.status === "approved") {
        setTeacher({ name: d.name ?? s.name, token: s.token });
        setPhase("ok");
      } else if (d.status === "invalid") {
        clearSession();
        setPhase("login");
      } else {
        setStatusKind(d.status as StatusKind);
        setPhase("status");
      }
    } catch {
      setStatusKind("unavailable");
      setPhase("status");
    }
  }, []);

  useEffect(() => {
    check();
  }, [check]);

  async function submitLogin(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await signIn(email.trim(), password);
      setPassword("");
      await check();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion impossible.");
    }
    setBusy(false);
  }

  async function submitRegister(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setInfo(null);
    try {
      await registerTeacher(name.trim(), email.trim(), password);
      setPassword("");
      setMode("login");
      setInfo(
        "Demande envoyée. Un administrateur Codalog doit valider votre compte avant que vous puissiez créer une salle. Vous pouvez vous connecter pour suivre l'état de votre demande."
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Création de la demande impossible.");
    }
    setBusy(false);
  }

  async function askAccess() {
    const s = loadSession();
    if (!s) return;
    setBusy(true);
    setError(null);
    try {
      await requestAccess(s.token);
      await check();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Demande impossible.");
    }
    setBusy(false);
  }

  function logout() {
    clearSession();
    setTeacher(null);
    setPassword("");
    setPhase("login");
  }

  if (!AUTH_URL) {
    return (
      <main className="page narrow">
        <h1>Espace professeur non configuré</h1>
        <p>
          L'adresse du service de connexion n'est pas configurée. Ajoutez{" "}
          <code>NEXT_PUBLIC_AUTH_URL</code> dans les variables d'environnement (voir{" "}
          <code>.env.example</code>), puis redéployez.
        </p>
      </main>
    );
  }

  if (phase === "loading") {
    return (
      <main className="page narrow">
        <p>Vérification de votre compte…</p>
        <p className="small">
          Si le service de connexion était en veille, cela peut prendre une trentaine de secondes.
        </p>
      </main>
    );
  }

  if (phase === "ok" && teacher) {
    return <>{children(teacher)}</>;
  }

  if (phase === "status") {
    return (
      <main className="page narrow">
        <h1>Espace professeur</h1>
        {statusKind === "pending" && (
          <>
            <div className="note">
              <strong>Demande en attente.</strong> Votre compte doit être validé par
              l'administrateur de Codalog. Revenez plus tard : l'accès s'ouvrira dès l'approbation.
            </div>
            <div className="actions">
              <button className="primary" onClick={check}>
                Vérifier à nouveau
              </button>
              <button className="secondary" onClick={logout}>
                Se déconnecter
              </button>
            </div>
          </>
        )}
        {statusKind === "rejected" && (
          <>
            <div className="note">
              <strong>Demande refusée.</strong> Contactez l'administrateur de Codalog si vous pensez
              qu'il s'agit d'une erreur, ou renvoyez une demande.
            </div>
            <div className="actions">
              <button className="primary" onClick={askAccess} disabled={busy}>
                Renvoyer une demande
              </button>
              <button className="secondary" onClick={logout}>
                Se déconnecter
              </button>
            </div>
          </>
        )}
        {statusKind === "none" && (
          <>
            <div className="note">
              Ce compte n'a pas encore l'accès professeur. Vous pouvez en faire la demande : un
              administrateur Codalog la validera.
            </div>
            <div className="actions">
              <button className="primary" onClick={askAccess} disabled={busy}>
                Demander l'accès professeur
              </button>
              <button className="secondary" onClick={logout}>
                Se déconnecter
              </button>
            </div>
          </>
        )}
        {statusKind === "unavailable" && (
          <>
            <div className="note">
              Le service de connexion ne répond pas pour l'instant (il peut être en veille).
              Réessayez dans une minute.
            </div>
            <div className="actions">
              <button className="primary" onClick={check}>
                Réessayer
              </button>
            </div>
          </>
        )}
        {error && <p className="bad">{error}</p>}
      </main>
    );
  }

  // phase === "login"
  return (
    <main className="page narrow">
      <h1>Espace professeur</h1>
      <div className="subtitle">
        Les diagnostics se passent avec votre accompagnement. Connectez-vous pour créer une salle.
      </div>

      <div className="tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "login"}
          className={`tab ${mode === "login" ? "selected" : ""}`}
          onClick={() => {
            setMode("login");
            setError(null);
          }}
        >
          Connexion
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "register"}
          className={`tab ${mode === "register" ? "selected" : ""}`}
          onClick={() => {
            setMode("register");
            setError(null);
            setInfo(null);
          }}
        >
          Demander un compte
        </button>
      </div>

      {info && <div className="note">{info}</div>}

      {mode === "login" ? (
        <form onSubmit={submitLogin}>
          <label className="field">
            Email
            <input
              type="text"
              inputMode="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="prenom.nom@exemple.com"
            />
          </label>
          <label className="field">
            Mot de passe
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && <p className="bad">{error}</p>}
          <div className="actions">
            <button className="primary" type="submit" disabled={busy || !email || !password}>
              {busy ? "Connexion…" : "Se connecter"}
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={submitRegister}>
          <div className="note">
            Votre compte sera créé « en attente » : un administrateur Codalog doit le valider avant
            que vous puissiez créer une salle.
          </div>
          <label className="field">
            Nom complet
            <input
              type="text"
              autoComplete="name"
              value={name}
              maxLength={80}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="field">
            Email
            <input
              type="text"
              inputMode="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="field">
            Mot de passe (8 caractères minimum)
            <input
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && <p className="bad">{error}</p>}
          <div className="actions">
            <button
              className="primary"
              type="submit"
              disabled={busy || !name.trim() || !email || password.length < 8}
            >
              {busy ? "Envoi…" : "Envoyer ma demande"}
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
