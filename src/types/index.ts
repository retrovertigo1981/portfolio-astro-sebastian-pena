export interface Project {
  id: string;
  title: string;
  description: string;
  techs: string[];
  liveUrl: string;
  codeUrl: string;
  splineUrl: string;
}

export interface Stat {
  label: string;
  target: number;
}