export type Stage = 'PALAVRAS 1' | 'PALAVRAS 2' | 'TEXTO';
export type ReadingLevel = 'Fluente' | 'Iniciante' | 'Nível 4' | 'Nível 3' | 'Nível 2' | 'Nível 1' | 'Não Avaliado';

export interface StageResult {
  wordCount: number;
  transcription: string;
}

export interface StudentAssessment {
  name: string;
  results: Record<Stage, StageResult | null>;
  manualLevel?: ReadingLevel;
}

export interface Student {
  id: string;
  name: string;
}

export interface Classroom {
  id: string;
  name: string;
  students: Student[];
}
