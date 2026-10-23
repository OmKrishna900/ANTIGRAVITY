export type RoomId = 
  | 'portal'
  | 'hippo'
  | 'doracake'
  | 'flower'
  | 'letters'
  | 'rain'
  | 'doraemon'
  | 'final';

export type ThemeId = 
  | 'dreamy-night'
  | 'pastel-garden'
  | 'doracake-bakery'
  | 'quiet-rain'
  | 'soft-clouds'
  | 'sunset-glow';

export interface RoomMeta {
  id: RoomId;
  number: number;
  name: string;
  subtitle: string;
  icon: string;
  color: string;
  description: string;
}

export interface LetterData {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  summary: string;
  content: string[];
  signature?: string;
}

export interface SecretState {
  hippoDoracake: boolean;
  doracakeBox: boolean;
  flowerPetals: boolean;
  quietSkySunrise: boolean;
  mascotTalk: boolean;
  finalBenchLetter: boolean;
}

