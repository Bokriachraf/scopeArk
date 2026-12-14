"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clearSession, loadSession } from "@/lib/teacher";

export default function SiteHeader() {
  const pathname = usePathname();
  const [name, setName] = useState<string | null>(null);

  // Relit la session à chaque changement de page (connexion / déconnexion)
  useEffect(() => {
    setName(loadSession()?.name ?? null);
  }, [pathname]);

  // La salle (/salle/CODE) a sa propre barre d'outils
  if (pathname.startsWith("/salle/")) return null;

  function logout() {
    clearSession();
    setName(null);
    window.location.href = "/salle";
  }

  return (
    <header className="site-header no-print">
      <Link href="/" className="brand">
        <span className="logo" aria-hidden="true">
          ∑
        </span>
        <span>ScopeArk</span>
      </Link>
      <nav className="site-nav">
        {name ? (
          <>
            <span className="small">{name}</span>
            <button className="secondary nav-btn" onClick={logout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link href="/diagnostic" className="nav-link">
              Demander un diagnostic
            </Link>
            <Link href="/salle" className="nav-link">
              Espace professeur
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
