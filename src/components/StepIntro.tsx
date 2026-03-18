interface StepIntroProps {
  nameA: string;
  nameB: string;
  onNameAChange: (v: string) => void;
  onNameBChange: (v: string) => void;
  onNext: () => void;
}

const STEPS = [
  { title: "Déclarez", desc: "Chaque personne décrit le conflit de son point de vue" },
  { title: "Précisez", desc: "Ajoutez des réponses aux questions de clarification" },
  { title: "Obtenez le verdict", desc: "L'IA analyse objectivement et rend son verdict" },
];

export default function StepIntro({ nameA, nameB, onNameAChange, onNameBChange, onNext }: StepIntroProps) {
  const canProceed = nameA.trim() !== "" && nameB.trim() !== "";

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-12 px-4">
      <div className="text-center space-y-3">
        <h1 className="text-4xl lg:text-5xl font-bold text-brand-900">
          Médiateur IA
        </h1>
        <p className="text-lg text-gray-500">
          Analyse objective de votre conflit par intelligence artificielle
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STEPS.map((step, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 text-center space-y-2"
          >
            <div className="w-8 h-8 mx-auto rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm">
              {i + 1}
            </div>
            <h3 className="font-semibold text-gray-800">{step.title}</h3>
            <p className="text-sm text-gray-500">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 text-center">
          Qui sont les deux personnes ?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-personA-main mb-1">
              Personne A
            </label>
            <input
              type="text"
              value={nameA}
              onChange={(e) => onNameAChange(e.target.value)}
              placeholder="Prénom ou pseudonyme"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-personA-main focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-personB-main mb-1">
              Personne B
            </label>
            <input
              type="text"
              value={nameB}
              onChange={(e) => onNameBChange(e.target.value)}
              placeholder="Prénom ou pseudonyme"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-personB-main focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="px-8 py-3 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Commencer l'analyse
        </button>
      </div>
    </div>
  );
}
