import type { Metadata } from "next";
import DemandeForm from "@/components/DemandeForm";

export const metadata: Metadata = {
  title: "Demander un diagnostic · ScopeArk",
  description:
    "Choisissez une date et laissez votre numéro : nous vous contactons pour fixer un diagnostic de mathématiques avec un professeur.",
};

export default function DiagnosticPage() {
  return <DemandeForm />;
}
