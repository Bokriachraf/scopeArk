"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import TeacherGate from "@/components/TeacherGate";
import type { TeacherInfo } from "@/components/TeacherGate";

// Alphabet sans caractères ambigus (pas de i, l, o, 0, 1)
const ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";

function newCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

function CreateRoom({ teacher }: { teacher: TeacherInfo }) {
  const [code, setCode] = useState("");
  const [origin, setOrigin] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCode(newCode());
    setOrigin(location.origin);
  }, []);

  const studentUrl = `${origin}/salle/${code}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(studentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  if (!code) {
    return (
      <main className="page narrow">
        <p>Création de la salle…</p>
      </main>
    );
  }

  return (
    <main className="page narrow">
      <h1>Nouvelle séance</h1>
      <div className="subtitle">Bonjour {teacher.name}. Tableau partagé et diagnostic, ensemble.</div>

      <div className="note">
        Envoyez le <strong>lien élève</strong> à l'élève, puis <strong>entrez vous-même dans la
        salle</strong> : le test ne démarre que lorsque vous êtes présent. La salle n'est pas
        enregistrée : le tableau disparaît quand tout le monde quitte.
      </div>

      <label className="field">
        Lien élève
        <input type="text" readOnly value={studentUrl} onFocus={(e) => e.currentTarget.select()} />
      </label>

      <div className="actions">
        <Link href={`/salle/${code}`} className="btn-link primary">
          Entrer dans la salle
        </Link>
        <button className="secondary" onClick={copy}>
          {copied ? "Lien copié ✔" : "Copier le lien élève"}
        </button>
        <button className="secondary" onClick={() => setCode(newCode())}>
          Nouvelle salle
        </button>
      </div>
    </main>
  );
}

export default function SallePage() {
  return <TeacherGate>{(teacher) => <CreateRoom teacher={teacher} />}</TeacherGate>;
}
