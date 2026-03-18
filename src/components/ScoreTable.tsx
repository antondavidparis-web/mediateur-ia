import type { AnalysisScores } from "../lib/types";
import ScoreBar from "./ScoreBar";

interface ScoreTableProps {
  scoresA: AnalysisScores;
  scoresB: AnalysisScores;
  nameA: string;
  nameB: string;
}

const LABELS: { key: keyof AnalysisScores; label: string }[] = [
  { key: "objectivite", label: "Objectivité" },
  { key: "coherence", label: "Cohérence logique" },
  { key: "maitrise", label: "Maîtrise émotionnelle" },
  { key: "responsabilite", label: "Responsabilité" },
  { key: "equite", label: "Équité" },
];

function totalScore(scores: AnalysisScores): number {
  return Object.values(scores).reduce((a, b) => a + b, 0);
}

export default function ScoreTable({ scoresA, scoresB, nameA, nameB }: ScoreTableProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-6">
      <h3 className="text-xl font-semibold text-gray-800 text-center">
        Scores comparatifs
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-personA-main text-center">
            {nameA}
          </h4>
          {LABELS.map(({ key, label }) => (
            <ScoreBar
              key={key}
              label={label}
              value={scoresA[key]}
              color="#1D9E75"
            />
          ))}
          <div className="pt-2 border-t border-gray-200 text-center">
            <span className="text-lg font-bold text-personA-main">
              Total : {totalScore(scoresA)}/50
            </span>
          </div>
        </div>
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-personB-main text-center">
            {nameB}
          </h4>
          {LABELS.map(({ key, label }) => (
            <ScoreBar
              key={key}
              label={label}
              value={scoresB[key]}
              color="#D85A30"
            />
          ))}
          <div className="pt-2 border-t border-gray-200 text-center">
            <span className="text-lg font-bold text-personB-main">
              Total : {totalScore(scoresB)}/50
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
