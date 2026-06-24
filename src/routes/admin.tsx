import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { Check, X, Users, Trophy, TrendingUp, Plus, Building2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { pendingApprovals as seedApprovals, classes, weeklyProgress, partners as seedPartners } from "@/lib/mock-data";
import { toast } from "sonner";
import { ReviewActivityModal, type PendingItem } from "@/components/modals/review-activity-modal";
import { AddPartnerModal } from "@/components/modals/add-partner-modal";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Administração — Viridis" }] }),
  component: AdminPage,
});

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      className={`rounded-2xl border border-border/60 bg-card p-6 shadow-soft ${className}`}
    >
      {children}
    </motion.div>
  );
}

const instStats = [
  { icon: Users, label: "Total de Alunos", value: "186", color: "bg-success/15 text-success" },
  { icon: Building2, label: "Turmas Ativas", value: "6", color: "bg-info/15 text-info" },
  { icon: Trophy, label: "Pontos Totais", value: "77.260", color: "bg-warning/15 text-warning" },
  { icon: TrendingUp, label: "Taxa de Conclusão", value: "87%", color: "bg-[oklch(0.62_0.14_60)]/15 text-[oklch(0.55_0.14_60)]" },
];

function AdminPage() {
  const [pending, setPending] = useState<PendingItem[]>(seedApprovals);
  const [partners, setPartners] = useState(seedPartners);
  const [review, setReview] = useState<PendingItem | null>(null);
  const [openPartner, setOpenPartner] = useState(false);

  function resolve(id: string, action: "approve" | "reject") {
    setPending((list) => list.filter((p) => p.id !== id));
    if (action === "approve") void 0;
  }
  return (
    <PageShell>
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            🏆 Painel do Professor / Administrador
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-foreground sm:text-3xl">Gestão e visão institucional</h1>
          <p className="text-sm text-muted-foreground">Ferramentas para professores e administradores institucionais.</p>
        </motion.div>

        {/* Pendentes */}
        <Card>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold uppercase tracking-widest text-foreground">Verificação de Pontos</h2>
              <p className="text-xs text-muted-foreground">Pedidos Pendentes de Aprovação</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button onClick={() => { setPending([]); toast.success("Todos aprovados"); }} className="inline-flex items-center gap-1.5 rounded-full bg-success px-3 py-1.5 text-xs font-bold text-success-foreground shadow-soft hover:opacity-90">
                <Check className="h-3.5 w-3.5" /> Aprovar Todos
              </button>
              <button onClick={() => { setPending([]); toast.error("Todos rejeitados"); }} className="inline-flex items-center gap-1.5 rounded-full bg-destructive px-3 py-1.5 text-xs font-bold text-destructive-foreground shadow-soft hover:opacity-90">
                <X className="h-3.5 w-3.5" /> Rejeitar Todos
              </button>
            </div>
          </div>
          {pending.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-border bg-background/40 p-8 text-center text-sm text-muted-foreground">
              Nenhuma aprovação pendente 🎉
            </div>
          ) : (
          <ul className="mt-4 space-y-2">
            {pending.map((p, i) => (
              <motion.li
                key={p.id}
                initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-success/20 bg-success/5 p-3 sm:grid-cols-[auto_minmax(0,2fr)_minmax(0,2fr)_auto_auto_auto]"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-card font-bold text-foreground">{p.student.charAt(0)}</div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Aluno</div>
                  <div className="truncate text-sm font-bold text-foreground">{p.student}</div>
                </div>
                <div className="col-span-3 grid grid-cols-3 gap-3 sm:col-span-1 sm:contents">
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Atividade</div>
                    <div className="truncate text-sm font-semibold text-foreground">{p.activity}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Data</div>
                    <div className="text-sm font-semibold text-foreground">{p.date}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Pontos</div>
                    <div className="text-sm font-extrabold text-success">+{p.points}</div>
                  </div>
                </div>
                <div className="col-span-3 flex justify-end gap-1.5 sm:col-span-1 sm:contents">
                  <button onClick={() => setReview(p)} className="grid h-8 w-8 place-items-center rounded-full bg-card text-muted-foreground ring-1 ring-border hover:bg-muted" title="Revisar"><Check className="h-4 w-4" /></button>
                  <button onClick={() => { resolve(p.id, "approve"); toast.success(`${p.student} aprovado`); }} className="grid h-8 w-8 place-items-center rounded-full bg-success text-success-foreground hover:opacity-90"><Check className="h-4 w-4" /></button>
                  <button onClick={() => setReview(p)} className="grid h-8 w-8 place-items-center rounded-full bg-destructive text-destructive-foreground hover:opacity-90"><X className="h-4 w-4" /></button>
                </div>
              </motion.li>
            ))}
          </ul>
          )}
        </Card>

        {/* Desempenho */}
        <Card>
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-foreground">Desempenho das Turmas</h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            <div>
              <div className="text-xs font-semibold text-muted-foreground">Pontos Totais por Turma</div>
              <div className="mt-2 h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={classes} margin={{ top: 6, right: 6, bottom: 0, left: -20 }}>
                    <XAxis dataKey="name" fontSize={11} axisLine={false} tickLine={false} />
                    <YAxis fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)" }} />
                    <Bar dataKey="points" fill="var(--color-success)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-muted-foreground">Progresso Semanal</div>
              <div className="mt-2 h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyProgress} margin={{ top: 6, right: 6, bottom: 0, left: -20 }}>
                    <XAxis dataKey="week" fontSize={11} axisLine={false} tickLine={false} />
                    <YAxis fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)" }} />
                    <Line type="monotone" dataKey="value" stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { name: "7A", points: 15420, students: 25, badge: 1, color: "bg-success text-success-foreground" },
              { name: "8B", points: 14200, students: 24, badge: 2, color: "bg-muted-foreground text-background" },
              { name: "8A", points: 13800, students: 28, badge: 3, color: "bg-warning text-warning-foreground" },
            ].map((c) => (
              <motion.div key={c.name} whileHover={{ y: -3 }} className="rounded-2xl border border-border/60 bg-background/60 p-4">
                <div className="flex items-start justify-between">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Turma {c.name}</div>
                  <span className={`grid h-6 w-6 place-items-center rounded-full text-[10px] font-extrabold ${c.color}`}>{c.badge}</span>
                </div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">{c.points.toLocaleString("pt-BR")}</div>
                <div className="text-xs text-muted-foreground">{c.students} alunos</div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Estatísticas + parcerias */}
        <Card>
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-foreground">Estatísticas Institucionais</h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="grid grid-cols-2 gap-3">
              {instStats.map((s) => (
                <motion.div key={s.label} whileHover={{ y: -3 }} className="rounded-2xl border border-border/60 bg-background/60 p-4">
                  <div className={`grid h-10 w-10 place-items-center rounded-xl ${s.color}`}><s.icon className="h-5 w-5" /></div>
                  <div className="mt-3 text-2xl font-extrabold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </motion.div>
              ))}
            </div>
            <div>
              <div className="text-xs font-semibold text-muted-foreground">Parcerias Locais</div>
              <ul className="mt-2 space-y-2">
                {partners.map((p, i) => (
                  <motion.li
                    key={p.name}
                    initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between rounded-xl border border-border/60 bg-background/60 px-4 py-2.5"
                  >
                    <div>
                      <div className="text-sm font-bold text-foreground">{p.name}</div>
                      <div className="text-xs text-muted-foreground">{p.type}</div>
                    </div>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-success/15 text-success"><Check className="h-3.5 w-3.5" /></span>
                  </motion.li>
                ))}
              </ul>
              <button onClick={() => setOpenPartner(true)} className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-soft hover:bg-primary/90">
                <Plus className="h-4 w-4" /> Adicionar Parceiro
              </button>
            </div>
          </div>
        </Card>
      </div>

      <ReviewActivityModal
        item={review}
        onOpenChange={(v) => !v && setReview(null)}
        onResolve={(id, action) => resolve(id, action)}
      />
      <AddPartnerModal
        open={openPartner}
        onOpenChange={setOpenPartner}
        onCreate={(p) => setPartners((list) => [...list, { name: p.name, type: p.type }])}
      />
    </PageShell>
  );
}
