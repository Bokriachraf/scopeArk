"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  AGES,
  COUNTRIES,
  GROUP_LABELS,
  sectionsFor,
  STANDARD_LEVELS,
  TRIMESTERS,
  describeSelection,
  isTestAvailable,
  levelHasTests,
  resolveTestId,
  trimesterHasTests,
} from "@/lib/catalog/countries";
import type { TestSelection } from "@/lib/catalog/countries";
import type { Country } from "@/lib/types";

/** Ce que l'élève a choisi : de quoi démarrer le test. */
export interface StartPayload {
  name: string;
  testId: string;
  country: Country;
  age?: number;
  contexte: string;
}

export default function TestSelector({
  onStart,
  submitLabel = "Commencer le test",
}: {
  onStart: (payload: StartPayload) => void;
  submitLabel?: string;
}) {
  const [name, setName] = useState("");
  const [country, setCountry] = useState<Country | null>(null);
  const [age, setAge] = useState<number | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const [trimester, setTrimester] = useState<number | null>(null);
  const [section, setSection] = useState<string | null>(null);

  const info = COUNTRIES.find((c) => c.id === country);
  const selection: TestSelection | null = country
    ? {
        country,
        age: age ?? undefined,
        level: level ?? undefined,
        trimester: trimester ?? undefined,
        section: section ?? undefined,
      }
    : null;
  const testId = selection ? resolveTestId(selection) : null;
  const available = isTestAvailable(testId);
  const levelObj = STANDARD_LEVELS.find((l) => l.id === level);

  function chooseCountry(c: Country) {
    setCountry(c);
    setAge(null);
    setLevel(null);
    setTrimester(null);
    setSection(null);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!selection || !testId || !available || !country) return;
    onStart({
      name: name.trim(),
      testId,
      country,
      age: age ?? undefined,
      contexte: describeSelection(selection),
    });
  }

  return (
    <form onSubmit={submit}>
      <label className="field">
        Prénom (facultatif)
        <input
          type="text"
          value={name}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ton prénom"
          autoComplete="given-name"
        />
      </label>

      {/* Étape 1 : pays */}
      <div className="field">
        1. Ton pays
        <div className="country-grid">
          {COUNTRIES.map((c) => (
            <button
              type="button"
              key={c.id}
              className={`country ${country === c.id ? "selected" : ""}`}
              onClick={() => chooseCountry(c.id)}
              aria-pressed={country === c.id}
            >
              <span className="country-flag">{c.flag}</span>
              <span className="country-name">{c.label}</span>
              <span className="country-desc">{c.description}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Étape 2 (Canada / France) : âge */}
      {info?.mode === "age" && (
        <div className="field">
          2. Ton âge
          <div className="age-grid">
            {AGES.map((a) => (
              <button
                type="button"
                key={a}
                className={`age ${age === a ? "selected" : ""}`}
                onClick={() => setAge(a)}
                aria-pressed={age === a}
              >
                {a} ans
              </button>
            ))}
          </div>
          {age && selection && (
            <div className="small" style={{ marginTop: 8 }}>
              Niveau du test : {describeSelection(selection)}
            </div>
          )}
        </div>
      )}

      {/* Étape 2 (Standard) : année scolaire */}
      {info?.mode === "level" && (
        <div className="field">
          2. Ton année scolaire
          {(["base", "secondaire"] as const).map((group) => (
            <div key={group}>
              <div className="group-title">{GROUP_LABELS[group]}</div>
              <div className="choice-grid">
                {STANDARD_LEVELS.filter((l) => l.group === group).map((l) => (
                  <button
                    type="button"
                    key={l.id}
                    className={`choice ${level === l.id ? "selected" : ""}`}
                    onClick={() => {
                      setLevel(l.id);
                      setTrimester(null);
                      setSection(null);
                    }}
                    aria-pressed={level === l.id}
                  >
                    {l.label}
                    {!levelHasTests(l.id) && <span className="soon">bientôt</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Étape 3 (Standard) : trimestre */}
      {info?.mode === "level" && levelObj && (
        <div className="field">
          3. Ton trimestre
          <div className="choice-grid">
            {TRIMESTERS.map((t) => (
              <button
                type="button"
                key={t.id}
                className={`choice ${trimester === t.id ? "selected" : ""}`}
                onClick={() => {
                  setTrimester(t.id);
                  setSection(null);
                }}
                aria-pressed={trimester === t.id}
              >
                {t.label}
                {!trimesterHasTests(levelObj.id, t.id) && <span className="soon">bientôt</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Étape 4 (Standard, 2ème à 4ème années) : section */}
      {info?.mode === "level" && levelObj?.hasSections && trimester && (
        <div className="field">
          4. Ta section
          <div className="choice-grid">
            {sectionsFor(levelObj).map((s) => {
              const id = resolveTestId({
                country: "standard",
                level: levelObj.id,
                trimester,
                section: s.id,
              });
              return (
                <button
                  type="button"
                  key={s.id}
                  className={`choice ${section === s.id ? "selected" : ""}`}
                  onClick={() => setSection(s.id)}
                  aria-pressed={section === s.id}
                >
                  {s.label}
                  {!isTestAvailable(id) && <span className="soon">bientôt</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Récapitulatif ou indisponibilité */}
      {selection && testId && available && (
        <div className="note">
          Test choisi : <strong>{describeSelection(selection)}</strong>
        </div>
      )}
      {selection && testId && !available && (
        <div className="note">
          Le test pour <strong>{describeSelection(selection)}</strong> n'est pas encore disponible.
          Il arrive prochainement.
        </div>
      )}
      <div className="actions">
        <button className="primary" type="submit" disabled={!available}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
