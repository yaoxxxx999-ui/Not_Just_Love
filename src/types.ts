export interface Question {
  id: number;
  content: string;
  level: 1 | 2 | 3;
  difficulty_score: number;
  scene_tags: string[];
  interpretation: string;
  follow_up: string;
}

export type AppView = 'home' | 'dive-intro' | 'play' | 'chat' | 'origin' | 'finale' | 'message';
