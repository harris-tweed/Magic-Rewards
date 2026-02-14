
export interface Category {
  id: string;
  name: string;
  icon: string;
  prompt: string;
  color: string;
}

export type AppState = 'KEY_ENTRY' | 'SELECTING' | 'GENERATING' | 'REWARD';

export interface GenerationStatus {
  message: string;
  progress: number;
}
