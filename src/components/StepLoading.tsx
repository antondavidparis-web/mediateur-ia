import { useEffect, useState } from "react";

const MESSAGES = [
  "Lecture des déclarations...",
  "Identification des biais cognitifs...",
  "Évaluation de la cohérence logique...",
  "Analyse des responsabilités...",
  "Formulation du verdict...",
];

export default function StepLoading() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-32 px-4 space-y-8">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-brand-100" />
        <div className="absolute inset-0 rounded-full border-4 border-brand-500 border-t-transparent animate-spin" />
      </div>
      <p className="text-lg text-gray-600 animate-pulse">{MESSAGES[index]}</p>
    </div>
  );
}
