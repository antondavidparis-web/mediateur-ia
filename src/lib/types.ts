export interface AnalysisScores {
  objectivite: number;
  coherence: number;
  maitrise: number;
  responsabilite: number;
  equite: number;
}

export interface PersonAnalysisData {
  affirmations: string[];
  suppositions: string[];
  ton: string;
  incoherences: string[];
  biais: string[];
}

export interface KeyPoints {
  forces: string[];
  faiblesses: string[];
}

export interface AnalysisResult {
  analyseA: PersonAnalysisData;
  analyseB: PersonAnalysisData;
  scoresA: AnalysisScores;
  scoresB: AnalysisScores;
  pointsClesA: KeyPoints;
  pointsClesB: KeyPoints;
  verdict: {
    conclusion: string;
    explication: string;
  };
  conseilsA: string[];
  conseilsB: string[];
}

export interface ConflictData {
  nameA: string;
  nameB: string;
  declarationA: string;
  declarationB: string;
  questionsA: string;
  questionsB: string;
}
