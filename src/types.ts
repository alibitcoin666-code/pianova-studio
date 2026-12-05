export type Pose = 'teach' | 'present' | 'cheer' | 'think' | 'wave';
export type Trans = 'fade' | 'slide' | 'wipe' | 'flip' | 'clock';
export type Scene = {
  type: 'title' | 'board' | 'keys' | 'quote' | 'outro';
  seconds: number;
  heading?: string;
  lines?: string[];        // board lines / quote text
  caption?: string;
  sequence?: string[];     // keys: notes lit in order e.g. ["C2","G2"]
  startOctave?: number; octaves?: number;
  pose?: Pose;
  transition?: Trans;
  narration: string;       // Persian voice-over for this clip
  music?: string;
  sfx?: {at: number; what: string}[];
};
export type Lesson = {series: string; number: number; title: string; subtitle?: string; scenes: Scene[]};
