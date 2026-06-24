import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Check, X, Sparkles, Trophy, ArrowRight, Heart } from "lucide-react";
import type { Lesson } from "@/lib/mock-data";
import { getQuizForLesson, type QuizQuestion } from "@/lib/quiz-data";

interface QuizModalProps {
  lesson: Lesson | null;
  onClose: () => void;
  onFinish: (xpEarned: number) => void;
}

export function QuizModal({ lesson, onClose, onFinish }: QuizModalProps) {
  const questions = useMemo<QuizQuestion[]>(
    () => (lesson ? getQuizForLesson(lesson) : []),
    [lesson],
  );

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [finished, setFinished] = useState(false);

  if (!lesson) return null;
  const q = questions[index];
  const total = questions.length;
  const progress = ((index + (revealed ? 1 : 0)) / total) * 100;

  const reset = () => {
    setIndex(0);
    setSelected(null);
    setRevealed(false);
    setCorrect(0);
    setHearts(3);
    setFinished(false);
  };

  const handleCheck = () => {
    if (selected === null) return;
    const isRight = selected === q.answer;
    if (isRight) setCorrect((c) => c + 1);
    else setHearts((h) => Math.max(0, h - 1));
    setRevealed(true);
  };

  const handleNext = () => {
    if (index + 1 >= total || hearts - (selected === q.answer ? 0 : 1) <= 0) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setRevealed(false);
  };

  const accuracy = total > 0 ? correct / total : 0;
  const xpEarned = Math.round(lesson.xp * (0.5 + accuracy * 0.5));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 grid place-items-center bg-foreground/50 p-4 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.94, y: 16, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.94, y: 16, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-card shadow-elevated"
        >
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-border bg-muted/40 px-5 py-3">
            <button
              onClick={() => {
                reset();
                onClose();
              }}
              className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-accent"
              aria-label="Fechar"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-muted">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-success to-primary"
              />
            </div>
            <div className="flex items-center gap-1 text-sm font-extrabold text-destructive">
              <Heart className="h-4 w-4 fill-destructive" /> {hearts}
            </div>
          </div>

          {!finished ? (
            <div className="p-6 sm:p-7">
              <div className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                Pergunta {index + 1} de {total}
              </div>
              <h3 className="mt-2 text-xl font-extrabold leading-snug text-foreground sm:text-2xl">
                {q.question}
              </h3>

              <div className="mt-5 space-y-2.5">
                {q.options.map((opt, i) => {
                  const isSel = selected === i;
                  const isCorrect = revealed && i === q.answer;
                  const isWrong = revealed && isSel && i !== q.answer;
                  return (
                    <motion.button
                      key={i}
                      disabled={revealed}
                      onClick={() => setSelected(i)}
                      whileTap={!revealed ? { scale: 0.98 } : undefined}
                      className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                        isCorrect
                          ? "border-success bg-success/10 text-success"
                          : isWrong
                            ? "border-destructive bg-destructive/10 text-destructive"
                            : isSel
                              ? "border-primary bg-primary/10 text-foreground shadow-soft"
                              : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/50"
                      }`}
                    >
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border text-[11px] font-extrabold ${
                          isCorrect
                            ? "border-success bg-success text-success-foreground"
                            : isWrong
                              ? "border-destructive bg-destructive text-destructive-foreground"
                              : isSel
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-muted text-muted-foreground"
                        }`}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="flex-1">{opt}</span>
                      {isCorrect && <Check className="h-5 w-5" strokeWidth={3} />}
                      {isWrong && <X className="h-5 w-5" strokeWidth={3} />}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-5 rounded-2xl border p-4 text-sm ${
                      selected === q.answer
                        ? "border-success/40 bg-success/10 text-success"
                        : "border-destructive/40 bg-destructive/10 text-destructive"
                    }`}
                  >
                    <div className="font-extrabold">
                      {selected === q.answer ? "Excelente!" : "Resposta incorreta"}
                    </div>
                    <div className="mt-1 text-foreground/80">{q.explanation}</div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6">
                {!revealed ? (
                  <button
                    onClick={handleCheck}
                    disabled={selected === null}
                    className="w-full rounded-2xl bg-gradient-to-b from-primary to-primary/80 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-primary-foreground shadow-[0_5px_0_oklch(0.30_0.10_150)] transition-all active:translate-y-1 active:shadow-none disabled:opacity-40 disabled:shadow-none"
                  >
                    Verificar
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-success to-success/80 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-success-foreground shadow-[0_5px_0_oklch(0.45_0.15_150)] transition-all active:translate-y-1 active:shadow-none"
                  >
                    {index + 1 >= total ? "Concluir" : "Próxima"} <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="p-7 text-center">
              <motion.div
                initial={{ scale: 0.4, rotate: -12 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 14 }}
                className={`mx-auto grid h-24 w-24 place-items-center rounded-full ${
                  hearts > 0
                    ? "bg-gradient-to-b from-warning to-warning/70 text-warning-foreground shadow-[0_8px_0_oklch(0.55_0.16_60)]"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <Trophy className="h-12 w-12" />
              </motion.div>
              <h3 className="mt-5 text-2xl font-extrabold">
                {hearts > 0 ? "Quiz concluído!" : "Tente novamente"}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Você acertou {correct} de {total} perguntas.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl border border-border bg-muted/40 p-3">
                  <div className="text-[10px] font-bold uppercase text-muted-foreground">Acertos</div>
                  <div className="mt-1 text-lg font-extrabold text-success">{correct}/{total}</div>
                </div>
                <div className="rounded-2xl border border-border bg-muted/40 p-3">
                  <div className="text-[10px] font-bold uppercase text-muted-foreground">Vidas</div>
                  <div className="mt-1 flex items-center justify-center gap-0.5 text-destructive">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Heart
                        key={i}
                        className={`h-4 w-4 ${i < hearts ? "fill-destructive" : "opacity-30"}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-warning/10 p-3">
                  <div className="text-[10px] font-bold uppercase text-warning">XP</div>
                  <div className="mt-1 flex items-center justify-center gap-1 text-lg font-extrabold text-warning">
                    <Sparkles className="h-4 w-4" /> +{hearts > 0 ? xpEarned : 0}
                  </div>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-2">
                {hearts > 0 ? (
                  <button
                    onClick={() => {
                      const earned = xpEarned;
                      reset();
                      onFinish(earned);
                    }}
                    className="w-full rounded-2xl bg-primary px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-primary-foreground shadow-soft hover:bg-primary/90"
                  >
                    Continuar
                  </button>
                ) : (
                  <>
                    <button
                      onClick={reset}
                      className="w-full rounded-2xl bg-primary px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-primary-foreground shadow-soft hover:bg-primary/90"
                    >
                      Repetir quiz
                    </button>
                    <button
                      onClick={() => {
                        reset();
                        onClose();
                      }}
                      className="text-xs font-semibold text-muted-foreground hover:text-foreground"
                    >
                      Sair sem recompensa
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
