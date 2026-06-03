export type FilterType = 'all' | 'active' | 'completed';

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

export type ThemeId =
  | 'indigo'
  | 'rose'
  | 'emerald'
  | 'amber'
  | 'violet'
  | 'sky'
  | 'dark';

export type Theme = {
  id: ThemeId;
  label: string;
  emoji: string;
  vars: Record<string, string>;
};
