import type { PersonAnalysisData } from "../lib/types";

interface PersonAnalysisProps {
  analysis: PersonAnalysisData;
  name: string;
  variant: "A" | "B";
}

export default function PersonAnalysis({ analysis, name, variant }: PersonAnalysisProps) {
  const borderColor = variant === "A" ? "border-personA-main" : "border-personB-main";
  const nameColor = variant === "A" ? "text-personA-main" : "text-personB-main";
  const bgLight = variant === "A" ? "bg-personA-light" : "bg-personB-light";

  return (
    <div className={`bg-white border-2 ${borderColor} rounded-xl shadow-sm p-6 space-y-4`}>
      <h4 className={`text-lg font-semibold ${nameColor}`}>{name}</h4>

      <div>
        <h5 className="text-sm font-semibold text-gray-700 mb-2">
          Affirmations principales
        </h5>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
          {analysis.affirmations.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </div>

      <div>
        <h5 className="text-sm font-semibold text-gray-700 mb-2">
          Ton émotionnel
        </h5>
        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${bgLight} ${nameColor}`}>
          {analysis.ton}
        </span>
      </div>

      {analysis.suppositions.length > 0 && (
        <div>
          <h5 className="text-sm font-semibold text-gray-700 mb-2">
            Suppositions implicites
          </h5>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            {analysis.suppositions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {analysis.biais.length > 0 && (
        <div>
          <h5 className="text-sm font-semibold text-gray-700 mb-2">
            Biais cognitifs
          </h5>
          <div className="flex flex-wrap gap-2">
            {analysis.biais.map((b, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      )}

      {analysis.incoherences.length > 0 && (
        <div>
          <h5 className="text-sm font-semibold text-gray-700 mb-2">
            Incohérences
          </h5>
          <div className="flex flex-wrap gap-2">
            {analysis.incoherences.map((inc, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700"
              >
                {inc}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
