import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import {
  ArrowLeft, User, Mail, Phone, MapPin, Lock, Sprout, Leaf, Ruler,
  Bell, Sun, Globe, Save, LogOut, Eye, EyeOff, Camera,
} from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { toast } from "sonner";

export const Route = createFileRoute("/perfil")({
  head: () => ({ meta: [{ title: "Perfil — Viridis" }] }),
  component: ProfilePage,
});

function Field({ icon: Icon, label, children }: { icon: any; label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {label}
      </span>
      {children}
    </label>
  );
}

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground transition-all placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15";

function Section({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-border/60 bg-card p-6 shadow-soft"
    >
      <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-foreground">
        <Icon className="h-4 w-4 text-primary" /> {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </motion.section>
  );
}

function ProfilePage() {
  const [showPwd, setShowPwd] = useState(false);
  const [notif, setNotif] = useState(true);
  const [dark, setDark] = useState(false);

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex items-center gap-3">
          <Link to="/" className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-accent">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-xl font-extrabold text-foreground">Editar Perfil</h1>
            <p className="text-xs text-muted-foreground">Gerencie suas informações pessoais</p>
          </div>
        </motion.div>

        <div className="mb-6 flex flex-col items-center">
          <motion.div whileHover={{ scale: 1.04 }} className="relative">
            <div className="grid h-24 w-24 place-items-center rounded-3xl bg-gradient-hero text-3xl font-extrabold text-primary-foreground shadow-elevated">A</div>
            <button className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-card text-primary shadow-soft ring-2 ring-background hover:bg-accent">
              <Camera className="h-4 w-4" />
            </button>
          </motion.div>
          <button className="mt-3 text-xs font-semibold text-primary hover:underline">Alterar foto</button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); toast.success("Perfil atualizado com sucesso!"); }} className="space-y-5">
          <Section icon={User} title="Informações Pessoais">
            <Field icon={User} label="Nome completo">
              <input className={inputCls} defaultValue="Ana Clara Ferreira" />
            </Field>
            <Field icon={Mail} label="E-mail">
              <input type="email" className={inputCls} defaultValue="ana@escola.edu.br" />
            </Field>
            <Field icon={Phone} label="Telefone">
              <input className={inputCls} defaultValue="(11) 98765-4321" />
            </Field>
            <Field icon={MapPin} label="Cidade / Região">
              <input className={inputCls} defaultValue="São Paulo, SP" />
            </Field>
            <Field icon={Lock} label="Senha">
              <div className="relative">
                <input type={showPwd ? "text" : "password"} className={`${inputCls} pr-10`} defaultValue="hortagram" />
                <button type="button" onClick={() => setShowPwd((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground">
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <button type="button" className="mt-1 text-xs font-semibold text-primary hover:underline">Alterar senha</button>
            </Field>
          </Section>

          <Section icon={Sprout} title="Sobre seu Jardim">
            <Field icon={Leaf} label="Tipo de cultivo / propriedade">
              <input className={inputCls} defaultValue="Horta escolar" />
            </Field>
            <Field icon={Ruler} label="Área plantada (m²)">
              <input type="number" className={inputCls} defaultValue={120} />
            </Field>
            <Field icon={Sprout} label="Principais culturas">
              <input className={inputCls} defaultValue="Alface, tomate, cenoura" />
            </Field>
          </Section>

          <Section icon={Bell} title="Preferências">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-background/60 p-3.5">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-accent-foreground"><Bell className="h-4 w-4" /></div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Notificações</div>
                  <div className="text-xs text-muted-foreground">Receber alertas de atividades e recompensas</div>
                </div>
              </div>
              <button type="button" onClick={() => setNotif((v) => !v)} className={`relative h-6 w-11 rounded-full transition-colors ${notif ? "bg-success" : "bg-muted"}`}>
                <motion.span animate={{ x: notif ? 22 : 2 }} className="absolute top-0.5 h-5 w-5 rounded-full bg-card shadow-soft" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-background/60 p-3.5">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-accent-foreground"><Sun className="h-4 w-4" /></div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Tema</div>
                  <div className="text-xs text-muted-foreground">{dark ? "Escuro" : "Claro"}</div>
                </div>
              </div>
              <button type="button" onClick={() => { setDark((v) => !v); document.documentElement.classList.toggle("dark"); }} className={`relative h-6 w-11 rounded-full transition-colors ${dark ? "bg-success" : "bg-muted"}`}>
                <motion.span animate={{ x: dark ? 22 : 2 }} className="absolute top-0.5 h-5 w-5 rounded-full bg-card shadow-soft" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-background/60 p-3.5">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-accent-foreground"><Globe className="h-4 w-4" /></div>
                <div className="text-sm font-semibold text-foreground">Idioma</div>
              </div>
              <select className="rounded-lg border border-input bg-background px-3 py-1.5 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option>Português</option>
                <option>English</option>
              </select>
            </div>
          </Section>

          <motion.button
            type="submit"
            whileHover={{ y: -2 }} whileTap={{ y: 1 }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-primary-foreground shadow-elevated transition-all hover:bg-primary/90"
          >
            <Save className="h-4 w-4" /> Salvar Alterações
          </motion.button>
          <Link to="/login" className="flex w-full items-center justify-center gap-2 rounded-2xl border border-destructive/30 bg-destructive/5 px-6 py-3 text-sm font-bold text-destructive transition-colors hover:bg-destructive/10">
            <LogOut className="h-4 w-4" /> Sair da Conta
          </Link>
        </form>
      </div>
    </PageShell>
  );
}
