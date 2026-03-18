interface StepQuestionsProps {
  nameA: string;
  nameB: string;
  questionsA: string;
  questionsB: string;
  onQuestionsAChange: (v: string) => void;
  onQuestionsBChange: (v: string) => void;
  onAnalyze: () => void;
  onSkip: () => void;
}

export default function StepQuestions({
  nameA,
  nameB,
  questionsA,
  questionsB,
  onQuestionsAChange,
  onQuestionsBChange,
  onAnalyze,
  onSkip,
}: StepQuestionsProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-6 py-8 px-4">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-800">
          Questions de clarification
        </h2>
        <p className="text-gray-500">
          Si vous avez posé des questions complémentaires, collez les réponses
          ici (optionnel)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-3">
          <label className="block text-lg font-semibold text-personA-main">
            Réponses de {nameA}
          </label>
          <textarea
            value={questionsA}
            onChange={(e) => onQuestionsAChange(e.target.value)}
            placeholder="Réponses aux questions complémentaires..."
            rows={8}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-personA-main focus:border-transparent resize-y text-sm"
          />
        </div>
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-3">
          <label className="block text-lg font-semibold text-personB-main">
            Réponses de {nameB}
          </label>
          <textarea
            value={questionsB}
            onChange={(e) => onQuestionsBChange(e.target.value)}
            placeholder="Réponses aux questions complémentaires..."
            rows={8}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-personB-main focus:border-transparent resize-y text-sm"
          />
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={onSkip}
          className="px-6 py-3 border border-gray-300 text-gray-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
        >
          Passer cette étape
        </button>
        <button
          onClick={onAnalyze}
          className="px-8 py-3 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-700 transition-colors"
        >
          Lancer l'analyse
        </button>
      </div>
    </div>
  );
}
