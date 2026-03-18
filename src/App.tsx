import { useState } from "react";
import type { ConflictData } from "./lib/types";
import { useAnalysis } from "./hooks/useAnalysis";
import StepIntro from "./components/StepIntro";
import StepDeclarations from "./components/StepDeclarations";
import StepQuestions from "./components/StepQuestions";
import StepLoading from "./components/StepLoading";
import StepResults from "./components/StepResults";

type Step = "intro" | "declarations" | "questions" | "loading" | "results";

function App() {
  const [step, setStep] = useState<Step>("intro");
  const [data, setData] = useState<ConflictData>({
    nameA: "",
    nameB: "",
    declarationA: "",
    declarationB: "",
    questionsA: "",
    questionsB: "",
  });
  const { result, error, analyze, reset: resetAnalysis } = useAnalysis();

  function updateData(partial: Partial<ConflictData>) {
    setData((prev) => ({ ...prev, ...partial }));
  }

  async function handleAnalyze() {
    setStep("loading");
    await analyze(data);
    setStep("results");
  }

  function handleReset() {
    setData({
      nameA: "",
      nameB: "",
      declarationA: "",
      declarationB: "",
      questionsA: "",
      questionsB: "",
    });
    resetAnalysis();
    setStep("intro");
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {step === "intro" && (
        <StepIntro
          nameA={data.nameA}
          nameB={data.nameB}
          onNameAChange={(v) => updateData({ nameA: v })}
          onNameBChange={(v) => updateData({ nameB: v })}
          onNext={() => setStep("declarations")}
        />
      )}

      {step === "declarations" && (
        <StepDeclarations
          nameA={data.nameA}
          nameB={data.nameB}
          declarationA={data.declarationA}
          declarationB={data.declarationB}
          onDeclarationAChange={(v) => updateData({ declarationA: v })}
          onDeclarationBChange={(v) => updateData({ declarationB: v })}
          onNext={() => setStep("questions")}
        />
      )}

      {step === "questions" && (
        <StepQuestions
          nameA={data.nameA}
          nameB={data.nameB}
          questionsA={data.questionsA}
          questionsB={data.questionsB}
          onQuestionsAChange={(v) => updateData({ questionsA: v })}
          onQuestionsBChange={(v) => updateData({ questionsB: v })}
          onAnalyze={handleAnalyze}
          onSkip={handleAnalyze}
        />
      )}

      {step === "loading" && <StepLoading />}

      {step === "results" && result && (
        <StepResults
          result={result}
          nameA={data.nameA}
          nameB={data.nameB}
          onReset={handleReset}
        />
      )}

      {step === "results" && error && (
        <div className="max-w-2xl mx-auto py-16 px-4 text-center space-y-4">
          <p className="text-red-600 font-semibold">Erreur : {error}</p>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-700 transition-colors"
          >
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
