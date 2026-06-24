import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Calendar, Check, User } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { currentUser, scheduleSlots } from "@/lib/mock-data";

export const Route = createFileRoute("/horarios")({
  head: () => ({ meta: [{ title: "Horários — Viridis" }] }),
  component: SchedulePage,
});

const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

function SchedulePage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-3xl bg-gradient-hero p-6 text-primary-foreground shadow-elevated sm:p-8"
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15 backdrop-blur-sm"><User className="h-6 w-6" /></div>
              <div className="min-w-0">
                <div className="truncate text-lg font-extrabold">{currentUser.name}</div>
                <div className="text-xs text-white/70">{currentUser.arborPoints} ArborPoints</div>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-xs font-semibold text-white/80">Dom. 19 - Sáb. 25, Fevereiro 2026</div>
              <div className="mt-2 flex flex-wrap justify-end gap-2 text-xs">
                <span className="text-white/70">Próximos:</span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-bold">Qui 23</span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-bold">Seg 27</span>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="mt-6 overflow-hidden rounded-3xl border border-border/60 bg-card p-2 shadow-soft sm:p-4"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr>
                  <th className="w-20"></th>
                  {days.map((d) => (
                    <th key={d} className="px-2 pb-3 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {scheduleSlots.map((row, ri) => (
                  <tr key={row.time}>
                    <td className="border-r border-border/60 pr-4 text-right text-sm font-extrabold text-foreground">{row.time}</td>
                    {row.days.map((cell, ci) => {
                      const isYou = cell === "you";
                      const isDone = cell === "completed";
                      return (
                        <td key={ci} className="p-1.5">
                          <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: (ri * 5 + ci) * 0.03 }}
                            whileHover={{ y: -2 }}
                            className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs ${
                              isYou
                                ? "bg-success/15 ring-2 ring-success"
                                : isDone
                                ? "bg-success/8 border border-border/60"
                                : "bg-muted/50 border border-border/60"
                            }`}
                          >
                            <span className={`truncate font-bold ${isYou ? "text-success uppercase tracking-wider" : "text-foreground"}`}>
                              {isYou ? "Você" : "Alguém"}
                            </span>
                            <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              isDone ? "bg-success text-success-foreground" : "bg-card text-muted-foreground border border-border"
                            }`}>
                              {isDone ? <><Check className="h-2.5 w-2.5" /> Concluído</> : <><Calendar className="h-2.5 w-2.5" /> Agendado</>}
                            </span>
                          </motion.div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </PageShell>
  );
}
