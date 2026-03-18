import { useState } from "react";
import type { AnalysisResult, ConflictData } from "../lib/types";
import { analyzeConflict } from "../lib/api";

export function useAnalysis() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function analyze(data: ConflictData) {
    setLoading(true);
    setError(null);
    try {
      const res = await analyzeConflict(data);
      setResult(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResult(null);
    setError(null);
  }

  return { result, loading, error, analyze, reset };
}
