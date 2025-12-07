const contentTypes = ["Dicas", "Bastidores", "Testemunhos", "Promoções"];

export default function AutopilotSettingsPage() {
  return (
    <div className="min-h-screen bg-background-dark px-4 pb-16 pt-8 text-white">
      <header className="mb-6 flex items-center justify-between">
        <div className="h-10 w-10 rounded-full bg-white/5" />
        <h1 className="text-lg font-semibold">Autopilot</h1>
        <div className="h-10 w-10 rounded-full bg-white/5" />
      </header>

      <main className="space-y-4">
        <section className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-semibold">Ativar autopilot</p>
              <p className="text-sm text-text-muted">
                Gera posts automaticamente com base no plano.
              </p>
            </div>
            <button className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
              Toggle
            </button>
          </div>
        </section>

        <section className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5 space-y-3">
          <div className="space-y-2">
            <label className="text-sm text-text-muted">Posts por semana</label>
            <input
              type="number"
              min={1}
              max={7}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm outline-none focus:border-primary"
              defaultValue={3}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-text-muted">Dias preferidos</label>
            <input
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm outline-none focus:border-primary"
              placeholder="Ex: segunda, quarta, sexta"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-text-muted">Tipo de conteúdo</label>
            <div className="flex flex-wrap gap-2">
              {contentTypes.map((type) => (
                <button
                  key={type}
                  className="rounded-full bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:border-primary hover:bg-white/10"
                  type="button"
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </section>

        <button className="w-full rounded-2xl bg-primary px-4 py-4 text-sm font-semibold text-white">
          Guardar autopilot
        </button>
      </main>
    </div>
  );
}



