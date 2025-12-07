const stylePresets = [
  { id: "flat", title: "Flat pastel", description: "Ilustração suave e colorida" },
  { id: "bold", title: "Bold meme", description: "Cores fortes e tipografia" },
  { id: "photo", title: "Foto suave", description: "Fotografia realista com luz suave" },
];

export default function StyleOnboardingPage() {
  return (
    <div className="min-h-screen bg-background-dark px-4 pb-12 pt-8 text-white">
      <header className="mb-6 flex items-center justify-between">
        <div className="h-10 w-10 rounded-full bg-white/5" />
        <h1 className="text-lg font-semibold">Banco de Estilo</h1>
        <div className="h-10 w-10 rounded-full bg-white/5" />
      </header>

      <main className="space-y-4">
        <p className="text-sm text-text-muted">
          Escolhe 3 a 5 referências para guiar os prompts visuais.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {stylePresets.map((preset) => (
            <button
              key={preset.id}
              className="rounded-2xl bg-background-card p-4 text-left shadow-lg border border-white/5 transition hover:border-primary"
              type="button"
            >
              <div className="mb-3 h-32 w-full rounded-xl bg-gradient-to-br from-primary/60 to-white/10" />
              <p className="text-base font-semibold">{preset.title}</p>
              <p className="text-sm text-text-muted">{preset.description}</p>
            </button>
          ))}
        </div>

        <button className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90">
          Guardar estilos
        </button>
      </main>
    </div>
  );
}



