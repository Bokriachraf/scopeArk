import { redirect } from "next/navigation";

/** Le test solo n'existe plus : le diagnostic se passe dans une salle, avec le professeur. */
export default function TestPage() {
  redirect("/salle");
}
