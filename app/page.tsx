"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import TestSelector from "@/components/TestSelector";
import type { StartPayload } from "@/components/TestSelector";

export default function Home() {
  const router = useRouter();

  function start(p: StartPayload) {
    sessionStorage.setItem("scopeark:profile", JSON.stringify(p));
    sessionStorage.removeItem("scopeark:progress");
    sessionStorage.removeItem("scopeark:report");
    router.push("/test");
  }

  return (
    <main className="home">
      <section className="hero">
        <h1>Diagnostic de mathématiques</h1>
        <p>
          Un court test adapté à ton pays et à ton niveau pour repérer tes points forts et les
          notions à travailler.
        </p>
        <ul className="pills">
          <li>10 à 12 questions à choix</li>
          <li>15 à 25 minutes</li>
          <li>Sans compte</li>
          <li>Rien n'est enregistré</li>
        </ul>
      </section>

      <div className="cards">
        <div className="card">
          <h2>Passer le test seul</h2>
          <TestSelector onStart={start} />
          <div className="note">
            Choisis la réponse qui te semble juste, ou « Je ne sais pas » si tu n'es pas sûr :
            c'est utile pour comprendre où t'aider.
          </div>
        </div>

        <aside className="card card-side">
          <h2>Séance avec un prof</h2>
          <p>Travaillez ensemble sur un tableau partagé, en direct.</p>
          <ul>
            <li>Le prof et l'élève écrivent en même temps</li>
            <li>Le prof suit le test question par question</li>
            <li>Le rapport arrive chez le prof dès la fin</li>
          </ul>
          <Link href="/salle" className="btn-link">
            Créer une salle
          </Link>
        </aside>
      </div>
    </main>
  );
}
