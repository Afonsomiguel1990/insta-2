"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const fields = [
  { key: "brandName", label: "Nome da marca/negócio", placeholder: "Ex: Go Digital" },
  { key: "businessType", label: "Tipo de negócio", placeholder: "Ex: agência de marketing digital" },
  { key: "location", label: "Localização", placeholder: "Cidade/país" },
  { key: "targetAudience", label: "Público alvo", placeholder: "Ex: pequenas e médias empresas em Portugal" },
  { key: "mainObjective", label: "Objetivo principal", placeholder: "Ex: aumentar engagement e conversões" },
  { key: "products", label: "Principais produtos/serviços", placeholder: "Ex: gestão de redes sociais, marketing digital" },
];

type FormData = Record<string, string>;

const STORAGE_KEY = "branda_onboarding_strategy";

export default function StrategyOnboardingPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({});
  const [loading, setLoading] = useState(false);

  // Load saved data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setFormData(JSON.parse(saved));
      } catch (e) {
        console.error("Error parsing saved strategy data:", e);
      }
    }
  }, []);

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));

    // Navigate to next step
    router.push("/onboarding/style");
  };

  const progress = 50; // Step 1 of 2

  return (
    <div className="min-h-screen bg-background-dark px-4 pb-12 pt-6 text-white">
      {/* Header with progress */}
      <header className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1 text-sm text-text-muted hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>
          <span className="text-xs text-text-muted">Passo 1 de 2</span>
        </div>
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <main className="max-w-lg mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold">Conta-nos sobre a tua marca</h1>
          <p className="text-sm text-text-muted">
            Estas informações ajudam-nos a criar conteúdo personalizado para o teu negócio.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <div
              key={field.key}
              className="space-y-2 rounded-2xl bg-background-card p-4 border border-white/5"
            >
              <label className="text-sm font-semibold">{field.label}</label>
              <input
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm outline-none focus:border-primary transition-colors"
                placeholder={field.placeholder}
                value={formData[field.key] || ""}
                onChange={(e) => handleChange(field.key, e.target.value)}
              />
            </div>
          ))}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "A guardar..." : "Continuar"}
          </Button>
        </form>
      </main>
    </div>
  );
}
