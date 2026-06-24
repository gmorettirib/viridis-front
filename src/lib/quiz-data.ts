import type { Lesson } from "./mock-data";

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

const generic: QuizQuestion[] = [
  {
    question: "Qual é a principal função das raízes de uma planta?",
    options: [
      "Realizar fotossíntese",
      "Absorver água e nutrientes do solo",
      "Atrair polinizadores",
      "Produzir sementes",
    ],
    answer: 1,
    explanation:
      "As raízes fixam a planta e absorvem água e minerais essenciais para seu desenvolvimento.",
  },
  {
    question: "Qual prática ajuda a manter o solo saudável em uma horta escolar?",
    options: [
      "Usar agrotóxicos com frequência",
      "Compostagem de resíduos orgânicos",
      "Deixar o solo descoberto",
      "Regar somente ao meio-dia",
    ],
    answer: 1,
    explanation:
      "A compostagem devolve nutrientes ao solo, melhora a estrutura e reduz resíduos.",
  },
  {
    question: "O que é rotação de culturas?",
    options: [
      "Plantar sempre a mesma espécie",
      "Alternar diferentes culturas no mesmo canteiro ao longo do tempo",
      "Girar os vasos a cada semana",
      "Cultivar apenas no inverno",
    ],
    answer: 1,
    explanation:
      "A rotação evita o esgotamento do solo e reduz pragas específicas de cada cultura.",
  },
  {
    question: "Qual é o melhor horário para regar as plantas em dias quentes?",
    options: ["Meio-dia", "Início da manhã ou final da tarde", "Apenas à noite", "Quando chove"],
    answer: 1,
    explanation:
      "Regar nos horários mais frescos reduz a evaporação e evita choque térmico.",
  },
  {
    question: "Quanto CO₂ uma árvore adulta pode absorver por ano em média?",
    options: ["1 kg", "10 kg", "Cerca de 22 kg", "200 kg"],
    answer: 2,
    explanation:
      "Uma árvore adulta absorve aproximadamente 22 kg de CO₂ por ano, ajudando a mitigar o aquecimento global.",
  },
];

export function getQuizForLesson(lesson: Lesson): QuizQuestion[] {
  // Shuffle deterministically by lesson id length and pick 4
  const start = lesson.id.length % generic.length;
  const ordered = [...generic.slice(start), ...generic.slice(0, start)];
  return ordered.slice(0, 4);
}
