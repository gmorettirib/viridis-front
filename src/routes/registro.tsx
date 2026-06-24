import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { Eye, EyeOff, Sprout, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/registro")({
  head: () => ({ meta: [{ title: "Criar conta — Viridis" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const [show, setShow] = useState(false);
  const [pwd, setPwd] = useState("");
  const strength = Math.min(100, pwd.length * 12 + (/[A-Z]/.test(pwd) ? 20 : 0) + (/\d/.test(pwd) ? 20 : 0));
  const label = strength < 40 ? "Fraco" : strength < 75 ? "Bom" : "Forte";
  const color = strength < 40 ? "bg-destructive" : strength < 75 ? "bg-warning" : "bg-success";

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <motion.aside
        initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
        className="relative hidden overflow-hidden bg-gradient-hero lg:block"
      >
        <div className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{ backgroundImage: "radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 60%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative flex h-full flex-col items-center justify-center gap-6 p-12 text-center text-primary-foreground">
          <motion.div animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 6, repeat: Infinity }} className="text-9xl">🌱</motion.div>
          <h2 className="max-w-md text-3xl font-extrabold leading-tight">Junte-se à comunidade Viridis</h2>
          <p className="max-w-md text-sm text-white/80">Cadastre-se e comece a transformar sua horta escolar em uma trilha de impacto.</p>
        </div>
      </motion.aside>

      <motion.section
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
        className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20"
      >
        <Link to="/" className="mb-12 inline-flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-hero text-primary-foreground"><Sprout className="h-5 w-5" /></div>
          <div className="leading-tight">
            <div className="text-base font-extrabold tracking-tight">VIRIDIS</div>
            <div className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">Cultivando Sustentabilidade</div>
          </div>
        </Link>

        <div className="max-w-sm">
          <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl">Registrar na Viridis</h1>
          <p className="mt-2 text-sm text-muted-foreground">Junte-se a vários outros que já estão se divertindo enquanto fazem uma boa ação.</p>

          <form onSubmit={(e) => { e.preventDefault(); toast.success("Conta criada com sucesso!"); }} className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">Email</span>
              <input type="email" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15" placeholder="seu.email@example.com" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">User name</span>
              <input className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15" placeholder="Como devemos te chamar?" />
            </label>
            <label className="block">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground">Senha</span>
                {pwd && (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    strength < 40 ? "bg-destructive/15 text-destructive" : strength < 75 ? "bg-warning/15 text-warning" : "bg-success/15 text-success"
                  }`}>{label}</span>
                )}
              </div>
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 pr-10 text-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
                  placeholder="Digite sua senha aqui"
                />
                <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {pwd && (
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div animate={{ width: `${strength}%` }} className={`h-full ${color}`} />
                </div>
              )}
            </label>
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input type="checkbox" className="h-4 w-4 rounded border-input" /> Lembrar de mim
            </label>

            <motion.button
              type="submit" whileHover={{ y: -2 }} whileTap={{ y: 1 }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-background shadow-elevated transition-all hover:opacity-90"
            >
              Criar conta <ArrowRight className="h-4 w-4" />
            </motion.button>
            <p className="text-center text-xs text-muted-foreground">
              Já tem conta? <Link to="/login" className="font-bold text-primary hover:underline">Entrar</Link>
            </p>
          </form>
        </div>
      </motion.section>
    </div>
  );
}
