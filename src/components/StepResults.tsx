import type { AnalysisResult, KeyPoints } from "../lib/types";
import PersonAnalysis from "./PersonAnalysis";
import ScoreTable from "./ScoreTable";
import VerdictCard from "./VerdictCard";
import AdviceCard from "./AdviceCard";

interface StepResultsProps {
  result: AnalysisResult;
  nameA: string;
  nameB: string;
  onReset: () => void;
}

function KeyPointsSection({ points, name, variant }: { points: KeyPoints; name: string; variant: "A" | "B" }) {
  const forceColor = "bg-green-100 text-green-800";
  const faiblesseColor = "bg-orange-100 text-orange-800";

  return (
    <div className="space-y-3">
      <h4 className={`text-lg font-semibold ${variant === "A" ? "text-personA-main" : "text-personB-main"}`}>
        {name}
      </h4>
      <div>
        <h5 className="text-sm font-medium text-gray-700 mb-2">Forces</h5>
        <div className="flex flex-wrap gap-2">
          {points.forces.map((f, i) => (
            <span key={i} className={`px-3 py-1 rounded-full text-xs font-medium ${forceColor}`}>
              {f}
            </span>
          ))}
        </div>
      </div>
      <div>
        <h5 className="text-sm font-medium text-gray-700 mb-2">Faiblesses</h5>
        <div className="flex flex-wrap gap-2">
          {points.faiblesses.map((f, i) => (
            <span key={i} className={`px-3 py-1 rounded-full text-xs font-medium ${faiblesseColor}`}>
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function StepResults({ result, nameA, nameB, onReset }: StepResultsProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-8 py-8 px-4">
      <h2 className="text-2xl font-bold text-gray-800 text-center">
        Résultats de l'analyse
      </h2>

      {/* Analyse */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PersonAnalysis analysis={result.analyseA} name={nameA} variant="A" />
        <PersonAnalysis analysis={result.analyseB} name={nameB} variant="B" />
      </div>

      {/* Scores */}
      <ScoreTable
        scoresA={result.scoresA}
        scoresB={result.scoresB}
        nameA={nameA}
        nameB={nameB}
      />

      {/* Points clés */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h3 className="text-xl font-semibold text-gray-800 text-center mb-6">
          Points clés
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <KeyPointsSection points={result.pointsClesA} name={nameA} variant="A" />
          <KeyPointsSection points={result.pointsClesB} name={nameB} variant="B" />
        </div>
      </div>

      {/* Verdict */}
      <VerdictCard
        conclusion={result.verdict.conclusion}
        explication={result.verdict.explication}
      />

      {/* Conseils */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdviceCard name={nameA} conseils={result.conseilsA} variant="A" />
        <AdviceCard name={nameB} conseils={result.conseilsB} variant="B" />
      </div>

      {/* Bouton reset */}
      <div className="text-center pt-4">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-700 transition-colors"
        >
          Nouvelle analyse
        </button>
      </div>
    </div>
  );
}
