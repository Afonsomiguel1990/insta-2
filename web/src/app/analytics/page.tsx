"use client";

import { AuthGuard } from "@/components/auth/AuthGuard";
import { BottomNav } from "@/components/layout/BottomNav";

const stats = [
  { label: "Posts gerados este mês", value: "24" },
  { label: "Carrosséis", value: "8" },
  { label: "Singles", value: "16" },
  { label: "Créditos usados", value: "42" },
];

export default function AnalyticsPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background-dark px-4 pb-24 pt-8 text-white">
        <header className="mb-6 flex items-center justify-center">
          <h1 className="text-lg font-semibold">Analytics</h1>
        </header>

        <main className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5"
              >
                <p className="text-xs text-text-muted mb-2">{stat.label}</p>
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl bg-background-card p-8 shadow-lg border border-white/5 min-h-[200px] flex items-center justify-center">
            <p className="text-sm text-text-muted text-center">
              Gráficos e insights virão aqui.
            </p>
          </section>
        </main>

        <BottomNav />
      </div>
    </AuthGuard>
  );
}

