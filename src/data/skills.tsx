import {
  SiReact, SiTypescript, SiJavascript, SiNodedotjs, SiPython, SiVite, SiTailwindcss,
  SiGit, SiGithub, SiFfmpeg, SiLinux, SiElectron, SiOllama, SiOpencv, SiSqlite, SiVitest,
} from 'react-icons/si'
import type { IconType } from 'react-icons'

export interface Skill { name: string; icon: IconType; color: string; group: 'Front-end' | 'Back-end' | 'IA & Dados' | 'Ferramentas' }

/** Só tecnologias usadas de verdade nos projetos (Corvelus, ViceClips, Clínica Escola, Narrador). */
export const skills: Skill[] = [
  { name: 'React', icon: SiReact, color: '#61dafb', group: 'Front-end' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178c6', group: 'Front-end' },
  { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e', group: 'Front-end' },
  { name: 'Vite', icon: SiVite, color: '#a78bfa', group: 'Front-end' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8', group: 'Front-end' },
  { name: 'Electron', icon: SiElectron, color: '#9feaf9', group: 'Front-end' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5fa04e', group: 'Back-end' },
  { name: 'Python', icon: SiPython, color: '#ffd43b', group: 'Back-end' },
  { name: 'SQLite', icon: SiSqlite, color: '#74b7e0', group: 'Back-end' },
  { name: 'Ollama', icon: SiOllama, color: '#ffffff', group: 'IA & Dados' },
  { name: 'OpenCV', icon: SiOpencv, color: '#8b7cf6', group: 'IA & Dados' },
  { name: 'FFmpeg', icon: SiFfmpeg, color: '#5cb85c', group: 'IA & Dados' },
  { name: 'Git', icon: SiGit, color: '#f05032', group: 'Ferramentas' },
  { name: 'GitHub', icon: SiGithub, color: '#ffffff', group: 'Ferramentas' },
  { name: 'Vitest', icon: SiVitest, color: '#729b1b', group: 'Ferramentas' },
  { name: 'Linux', icon: SiLinux, color: '#fcc624', group: 'Ferramentas' },
]
