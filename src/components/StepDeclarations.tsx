interface StepDeclarationsProps {
  nameA: string;
  nameB: string;
  declarationA: string;
  declarationB: string;
  onDeclarationAChange: (v: string) => void;
  onDeclarationBChange: (v: string) => void;
  onNext: () => void;
}

export default function StepDeclarations({
  nameA,
  nameB,
  declarationA,
  declarationB,
  onDeclarationAChange,
  onDeclarationBChange,
  onNext,
}: StepDeclarationsProps) {
  const canProceed = declarationA.trim() !== "" && declarationB.trim() !== "";

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-8 px-4">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-800">Déclarations</h2>
        <p className="text-gray-500">
          Chaque personne décrit le conflit de son point de vue
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-3">
          <label className="block text-lg font-semibold text-personA-main">
            {nameA}
          </label>
          <textarea
            value={declarationA}
            onChange={(e) => onDeclarationAChange(e.target.value)}
            placeholder={`${nameA} décrit sa version des faits...`}
            rows={10}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-personA-main focus:border-transparent resize-y text-sm"
          />
        </div>
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-3">
          <label className="block text-lg font-semibold text-personB-main">
            {nameB}
          </label>
          <textarea
            value={declarationB}
            onChange={(e) => onDeclarationBChange(e.target.value)}
            placeholder={`${nameB} décrit sa version des faits...`}
            rows={10}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-personB-main focus:border-transparent resize-y text-sm"
          />
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="px-8 py-3 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Suivant
        </button>
      </div>
    </div>
  );
}
