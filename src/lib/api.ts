import type { ConflictData, AnalysisResult } from "./types";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompt";

const API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-4-20250514";

/** Extrait le premier objet JSON d'une chaîne, en ignorant le markdown ou le texte autour. */
function extractJson(text: string): string {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) {
    throw new Error("La réponse de l'IA ne contient pas de JSON exploitable.");
  }
  return text.slice(start, end + 1);
}

/** Vérifie que l'objet renvoyé a bien la forme attendue d'un AnalysisResult. */
function validate(obj: unknown): asserts obj is AnalysisResult {
  const required = [
    "analyseA",
    "analyseB",
    "scoresA",
    "scoresB",
    "pointsClesA",
    "pointsClesB",
    "verdict",
    "conseilsA",
    "conseilsB",
  ];
  if (typeof obj !== "object" || obj === null) {
    throw new Error("La réponse de l'IA est invalide.");
  }
  const missing = required.filter((k) => !(k in obj));
  if (missing.length > 0) {
    throw new Error(
      `La réponse de l'IA est incomplète (champs manquants : ${missing.join(", ")}).`
    );
  }
}

function httpErrorMessage(status: number, body: string): string {
  switch (status) {
    case 401:
      return "Clé API invalide ou manquante. Vérifiez VITE_ANTHROPIC_API_KEY.";
    case 429:
      return "Trop de requêtes envoyées à l'API. Réessayez dans un instant.";
    case 529:
      return "Le service Anthropic est temporairement surchargé. Réessayez plus tard.";
    default:
      return `Erreur de l'API (${status}) : ${body}`;
  }
}

export async function analyzeConflict(data: ConflictData): Promise<AnalysisResult> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Clé API absente. Renseignez VITE_ANTHROPIC_API_KEY dans un fichier .env (voir .env.example)."
    );
  }

  let response: Response;
  try {
    response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 4000,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: buildUserPrompt(data) }],
      }),
    });
  } catch {
    throw new Error("Impossible de contacter l'API. Vérifiez votre connexion réseau.");
  }

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(httpErrorMessage(response.status, body));
  }

  const json = await response.json();
  const text: string =
    json.content?.map((b: { text?: string }) => b.text || "").join("") || "";

  let parsed: unknown;
  try {
    parsed = JSON.parse(extractJson(text));
  } catch (e) {
    if (e instanceof SyntaxError) {
      throw new Error("La réponse de l'IA n'est pas un JSON valide.");
    }
    throw e;
  }

  validate(parsed);
  return parsed;
}
