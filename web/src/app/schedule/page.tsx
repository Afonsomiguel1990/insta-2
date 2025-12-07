"use client";

import { AuthGuard } from "@/components/auth/AuthGuard";
import { BottomNav } from "@/components/layout/BottomNav";

const events = [
  { title: "Lançamento especial", time: "10:00", source: "Autopilot" },
  { title: "Você sabia? 5 dicas", time: "15:00", source: "Autopilot" },
];

export default function SchedulePage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background-dark px-4 pb-24 pt-8 text-white">
        <header className="mb-6 flex items-center justify-center">
          <h1 className="text-lg font-semibold">Calendário</h1>
        </header>

      <main className="space-y-6">
        <section className="rounded-2xl bg-background-card p-4 border border-white/5 shadow-lg">
          <p className="text-sm text-text-muted">
            Seleciona um dia para ver os posts agendados.
          </p>
          <div className="mt-4 grid grid-cols-7 gap-2 text-center text-sm text-text-muted">
            {Array.from({ length: 28 }).map((_, index) => (
              <div
                key={index}
                className="rounded-full bg-white/5 px-3 py-2 text-white/80"
              >
                {index + 1}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          {events.map((event) => (
            <div
              key={event.title}
              className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5"
            >
              <p className="text-base font-semibold">{event.title}</p>
              <p className="text-sm text-text-muted">
                {event.time} • {event.source}
              </p>
            </div>
          ))}
        </section>
      </main>
      <BottomNav />
    </div>
    </AuthGuard>
  );
}

