export type Accent = "mint" | "amber" | "blue";

export type Layer = {
  label: string;
  value: string;
  detail: string;
  status: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix: string;
  delta: string;
};

export type TimelineCue = {
  word: string;
  frame: number;
};

export type AudioSceneDuration = {
  id: string;
  file: string;
  durationSeconds: number;
  frames: number;
  cues: TimelineCue[];
};

export type SceneScript = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  narration: string;
  accent: Accent;
  layers: Layer[];
  stats: Stat[];
  cues: string[];
  retention: boolean;
  retentionPoints?: number[];
};
