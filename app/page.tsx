import { redirect } from "next/navigation";

/**
 * Le diagnostic ne se passe qu'en présence d'un professeur : l'accueil est l'espace
 * professeur (connexion, puis création d'une salle).
 */
export default function Home() {
  redirect("/salle");
}
