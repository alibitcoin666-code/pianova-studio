export type Scene = {
  type: 'intro' | 'text' | 'keys' | 'outro';
  seconds: number;
  heading?: string;
  bullets?: string[];
  caption?: string;
  highlight?: string[];
  octaves?: number;
  pose?: 'idle' | 'point' | 'wave' | 'cheer' | 'think' | 'present';
  narration: string;   // Persian voice-over text for this clip
  music?: string;      // background music mood note
  sfx?: {at: number; what: string}[]; // seconds from scene start
};
export type Lesson = {series: string; number: number; title: string; subtitle?: string; scenes: Scene[]};
