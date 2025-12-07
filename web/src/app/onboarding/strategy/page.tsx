const fields = [
  { label: "Tipo de negócio", placeholder: "Ex: clínica de estética" },
  { label: "Localização", placeholder: "Cidade/país" },
  { label: "Público alvo", placeholder: "Ex: mulheres 25-40" },
  { label: "Objetivo principal", placeholder: "Ex: gerar marcações" },
  { label: "Frequência desejada", placeholder: "Ex: 3 posts/semana" },
  { label: "Principais produtos/serviços", placeholder: "Ex: limpeza facial" },
];

export default function StrategyOnboardingPage() {
  return (
    <div className="min-h-screen bg-background-dark px-4 pb-12 pt-8 text-white">
      <header className="mb-6 flex items-center justify-between">
        <div className="h-10 w-10 rounded-full bg-white/5" />
        <h1 className="text-lg font-semibold">Onboarding Estratégico</h1>
        <div className="h-10 w-10 rounded-full bg-white/5" />
      </header>

      <main className="space-y-4">
        <p className="text-sm text-text-muted">
          Responde para criarmos pilares, ideias e calendário inicial.
        </p>

        <form className="space-y-4">
          {fields.map((field) => (
            <div key={field.label} className="space-y-2 rounded-2xl bg-background-card p-4 border border-white/5">
              <label className="text-sm font-semibold">{field.label}</label>
              <input
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm outline-none focus:border-primary"
                placeholder={field.placeholder}
              />
            </div>
          ))}
          <button
            type="submit"
            className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Gerar estratégia com Gemini 3 Pro
          </button>
        </form>
      </main>
    </div>
  );
}



