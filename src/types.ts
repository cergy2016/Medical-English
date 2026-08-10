export type UnitId = 
  | 'unit1' 
  | 'unit2' 
  | 'unit3' 
  | 'unit4' 
  | 'unit5' 
  | 'unit6' 
  | 'unit7' 
  | 'unit8' 
  | 'unit9' 
  | 'unit10' 
  | 'unit11' 
  | 'unit12' 
  | 'unit13' 
  | 'unit14' 
  | 'unit15' 
  | 'glossary' 
  | 'tutor';

export interface UnitInfo {
  id: UnitId;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  badge?: string;
}

export interface GlossaryTerm {
  term: string;
  pos: string; // Part of Speech e.g. "N", "V", "Adj", "Abbr", "PHR"
  def: string;
  category?: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
  gender: 'male' | 'female';
}

export interface McQuestion {
  id: string;
  prompt: string;
  options: { val: string; label: string }[];
  correctVal: string;
}

export interface TrueFalseQuestion {
  id: string;
  statement: string;
  correctAnswer: boolean;
}

export interface DropdownQuestion {
  id: string;
  preText: string;
  correctValue: string;
  options: string[];
  postText?: string;
}

export interface FormCheckField {
  key: string;
  label: string;
  correctValue: string;
  placeholder: string;
}

export interface MatchingPair {
  id: string;
  word: string;
  definition: string;
}

export interface UserProgressState {
  completedUnits: Record<string, boolean>;
  completedTasks: Record<string, boolean>;
  quizScores: Record<string, number>;
  overallPercent: number;
}
