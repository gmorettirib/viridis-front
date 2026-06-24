export const currentUser = {
  name: "Ana Clara Ferreira",
  initial: "A",
  arborPoints: 1250,
  level: 7,
  xp: 1250,
  xpToNext: 1500,
  streak: 12,
};

export type LessonStatus = "completed" | "current" | "available" | "locked";
export type LessonKind = "lesson" | "challenge" | "exam" | "certificate" | "trophy";

export interface Lesson {
  id: string;
  title: string;
  status: LessonStatus;
  kind: LessonKind;
  xp: number;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  color: string;
  progress: number;
  lessons: Lesson[];
}

export const modules: Module[] = [
  {
    id: "m1",
    title: "Plantio Básico",
    description: "Fundamentos do cultivo e preparação do solo",
    color: "oklch(0.62 0.18 150)",
    progress: 100,
    lessons: [
      { id: "l1", title: "Sementes e germinação", status: "completed", kind: "lesson", xp: 50 },
      { id: "l2", title: "Tipos de solo", status: "completed", kind: "lesson", xp: 50 },
      { id: "l3", title: "Desafio: Primeira muda", status: "completed", kind: "challenge", xp: 100 },
      { id: "l4", title: "Avaliação do módulo", status: "completed", kind: "exam", xp: 150 },
    ],
  },
  {
    id: "m2",
    title: "Nutrição do Solo",
    description: "Compostagem, adubos e ciclo de nutrientes",
    color: "oklch(0.62 0.18 150)",
    progress: 100,
    lessons: [
      { id: "l5", title: "Macronutrientes", status: "completed", kind: "lesson", xp: 50 },
      { id: "l6", title: "Composto orgânico", status: "completed", kind: "lesson", xp: 50 },
      { id: "l7", title: "Desafio: Composteira", status: "completed", kind: "challenge", xp: 100 },
    ],
  },
  {
    id: "m3",
    title: "Controle de Pragas",
    description: "Manejo natural e prevenção integrada",
    color: "oklch(0.65 0.17 95)",
    progress: 60,
    lessons: [
      { id: "l8", title: "Insetos benéficos", status: "completed", kind: "lesson", xp: 50 },
      { id: "l9", title: "Repelentes naturais", status: "current", kind: "lesson", xp: 60 },
      { id: "l10", title: "Desafio: Calda caseira", status: "available", kind: "challenge", xp: 100 },
      { id: "l11", title: "Avaliação", status: "locked", kind: "exam", xp: 150 },
    ],
  },
  {
    id: "m4",
    title: "Alimentação Saudável",
    description: "Da horta ao prato: nutrição consciente",
    color: "oklch(0.62 0.16 240)",
    progress: 0,
    lessons: [
      { id: "l12", title: "Grupos alimentares", status: "locked", kind: "lesson", xp: 50 },
      { id: "l13", title: "Receitas da horta", status: "locked", kind: "lesson", xp: 50 },
    ],
  },
  {
    id: "m5",
    title: "Compostagem Avançada",
    description: "Vermicompostagem e bioinsumos",
    color: "oklch(0.70 0.18 50)",
    progress: 0,
    lessons: [
      { id: "l14", title: "Minhocário", status: "locked", kind: "lesson", xp: 80 },
    ],
  },
  {
    id: "m6",
    title: "Certificado Final",
    description: "Conclusão da trilha de sustentabilidade",
    color: "oklch(0.75 0.16 75)",
    progress: 0,
    lessons: [
      { id: "l15", title: "Certificado Viridis", status: "locked", kind: "certificate", xp: 500 },
    ],
  },
];

export const achievements = [
  { id: "a1", title: "Primeira Semente", description: "Concluiu sua primeira lição", icon: "Sprout", earned: true, color: "success" },
  { id: "a2", title: "Compostador", description: "Completou módulo de nutrição", icon: "Recycle", earned: true, color: "success" },
  { id: "a3", title: "Sequência de 7 dias", description: "Estudou 7 dias seguidos", icon: "Flame", earned: true, color: "warning" },
  { id: "a4", title: "Conhecedor de Pragas", description: "Termine o módulo 3", icon: "Bug", earned: false, color: "muted" },
  { id: "a5", title: "Mestre Jardineiro", description: "Conclua todos os módulos", icon: "Trophy", earned: false, color: "muted" },
  { id: "a6", title: "Top 3 Ranking", description: "Entre os 3 primeiros do mês", icon: "Medal", earned: false, color: "muted" },
];

export const rewards = [
  { id: "r1", title: "Cesta de Legumes do Bairro", partner: "Horta da Esquina", points: 500, image: "🥬" },
  { id: "r2", title: "Desconto na Padaria Local", partner: "Pão Quente", points: 300, image: "🥖" },
  { id: "r3", title: "Livro sobre Sustentabilidade", partner: "Livraria Verde", points: 800, image: "📗" },
  { id: "r4", title: "Kit de Jardinagem", partner: "Jardinagem & Cia", points: 1200, image: "🌱" },
  { id: "r5", title: "Workshop de Compostagem", partner: "EcoLab", points: 700, image: "♻️" },
  { id: "r6", title: "Muda de Árvore Frutífera", partner: "Viveiro Local", points: 400, image: "🌳" },
];

export const ranking = [
  { pos: 1, name: "Maria Silva", points: 2850, you: false },
  { pos: 2, name: "João Santos", points: 2420, you: false },
  { pos: 3, name: "Ana Costa", points: 1980, you: false },
  { pos: 4, name: "Você", points: 1250, you: true },
  { pos: 5, name: "Pedro Lima", points: 1120, you: false },
];

export const growthData = [
  { month: "Jan", value: 320 },
  { month: "Fev", value: 480 },
  { month: "Mar", value: 720 },
  { month: "Abr", value: 980 },
  { month: "Mai", value: 1250 },
];

export const plantsData = [
  { name: "Tomate", value: 85 },
  { name: "Alface", value: 72 },
  { name: "Cenoura", value: 68 },
  { name: "Pimentão", value: 58 },
  { name: "Couve", value: 78 },
];

export const impactData = [
  { name: "CO₂ Reduzido", value: 45 },
  { name: "Água Economizada", value: 30 },
  { name: "Resíduos Reciclados", value: 25 },
];

export const pendingApprovals = [
  { id: "p1", student: "Maria Silva", activity: "Plantio de Tomates", date: "04/05/2026", points: 50 },
  { id: "p2", student: "João Santos", activity: "Compostagem", date: "04/05/2026", points: 75 },
  { id: "p3", student: "Ana Costa", activity: "Controle de Pragas", date: "03/05/2026", points: 100 },
  { id: "p4", student: "Pedro Lima", activity: "Colheita", date: "03/05/2026", points: 50 },
];

export const classes = [
  { name: "6A", points: 11200 },
  { name: "6B", points: 9800 },
  { name: "7A", points: 15420 },
  { name: "7B", points: 12100 },
  { name: "8A", points: 13800 },
  { name: "8B", points: 14200 },
];

export const weeklyProgress = [
  { week: "Sem 1", value: 2400 },
  { week: "Sem 2", value: 3100 },
  { week: "Sem 3", value: 3800 },
  { week: "Sem 4", value: 4200 },
  { week: "Sem 5", value: 4600 },
];

export const partners = [
  { name: "Horta da Esquina", type: "Vegetais" },
  { name: "Pão Quente", type: "Padaria" },
  { name: "Livraria Verde", type: "Educação" },
  { name: "Jardinagem & Cia", type: "Ferramentas" },
];

export const scheduleSlots = [
  { time: "7 A.M.", days: ["completed", "completed", "scheduled", "you", "scheduled"] },
  { time: "9 A.M.", days: ["completed", "completed", "scheduled", "you", "scheduled"] },
  { time: "11 A.M.", days: ["completed", "completed", "scheduled", "scheduled", "scheduled"] },
  { time: "1 P.M.", days: ["completed", "scheduled", "scheduled", "scheduled", "scheduled"] },
  { time: "3 P.M.", days: ["completed", "scheduled", "scheduled", "scheduled", "scheduled"] },
];
