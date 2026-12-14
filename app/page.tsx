import Link from "next/link";

/**
 * Accueil : deux entrées.
 * - Professeur : espace professeur (connexion, puis création d'une salle).
 * - Élève ou parent : demande de diagnostic (date + numéro). Le diagnostic lui-même reste
 *   toujours fait en présence d'un professeur ; la demande sert à fixer le rendez-vous.
 */
export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <h1>Le diagnostic de mathématiques, avec un professeur</h1>
        <p>
          Un test adapté au niveau de l'élève, un tableau partagé en direct et un rapport clair pour
          savoir par où commencer.
        </p>
      </section>

      <section className="entry-grid">
        <article className="card entry-card">
          <div className="entry-icon" aria-hidden="true">
            🎓
          </div>
          <h2>Je suis professeur</h2>
          <p className="small" style={{ fontSize: 14.5 }}>
            Ouvrez une salle, envoyez le lien à l'élève et menez le diagnostic en direct.
          </p>
          <ul>
            <li>Connexion avec votre compte Codalog</li>
            <li>Tableau partagé et suivi du test en temps réel</li>
            <li>Rapport d'observation dès la fin du test</li>
          </ul>
          <div className="entry-action">
            <Link href="/salle" className="btn-link primary">
              Accéder à l'espace professeur
            </Link>
          </div>
        </article>

        <article className="card card-side entry-card">
          <div className="entry-icon" aria-hidden="true">
            ✏️
          </div>
          <h2>Je suis élève ou parent</h2>
          <p>Demandez un diagnostic : choisissez une date, nous vous rappelons pour confirmer.</p>
          <ul>
            <li>Une date et un créneau qui vous conviennent</li>
            <li>Un appel ou un message WhatsApp pour fixer le rendez-vous</li>
            <li>Le diagnostic se passe en direct avec un professeur</li>
          </ul>
          <div className="entry-action">
            <Link href="/diagnostic" className="btn-link">
              Demander un diagnostic
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}
