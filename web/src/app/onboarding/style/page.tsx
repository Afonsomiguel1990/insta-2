"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const stylePresets = [
  { id: "flat", title: "Flat pastel", description: "Ilustração suave e colorida", tags: ["flat illustration", "pastel colours", "playful"] },
  { id: "bold", title: "Bold meme", description: "Cores fortes e tipografia", tags: ["bold typography", "vibrant colors", "meme style"] },
  { id: "photo", title: "Foto suave", description: "Fotografia realista com luz suave", tags: ["photography", "soft lighting", "realistic"] },
  { id: "minimal", title: "Minimalista", description: "Design limpo e espaço negativo", tags: ["minimalist", "clean design", "white space"] },
  { id: "3d", title: "3D glossy", description: "Elementos 3D brilhantes e modernos", tags: ["3d render", "glossy", "modern"] },
  { id: "gradient", title: "Gradientes", description: "Fundos com gradientes vibrantes", tags: ["gradient background", "vibrant", "modern"] },
];

const STORAGE_KEY = "branda_onboarding_style";

export default function StyleOnboardingPage() {
  const router = useRouter();
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load saved data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setSelectedStyles(JSON.parse(saved));
      } catch (e) {
        console.error("Error parsing saved style data:", e);
      }
    }
  }, []);

  const toggleStyle = (styleId: string) => {
    setSelectedStyles((prev) => {
      if (prev.includes(styleId)) {
        return prev.filter((id) => id !== styleId);
      }
      if (prev.length >= 5) {
        return prev; // Max 5 styles
      }
      return [...prev, styleId];
    });
  };

  const handleSubmit = async () => {
    if (selectedStyles.length < 1) {
      setError("Seleciona pelo menos 1 estilo visual");
      return;
    }

    setLoading(true);
    setError(null);

    // Save selected styles with full preset data to localStorage
    const selectedPresets = stylePresets
      .filter((p) => selectedStyles.includes(p.id))
      .map((p) => ({
        id: p.id,
        title: p.title,
        tags: p.tags,
      }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedPresets));

    // Navigate to sign up
    router.push("/sign-up");
  };

  const progress = 100; // Step 2 of 2

  return (
    <div className="min-h-screen bg-background-dark px-4 pb-12 pt-6 text-white">
      {/* Header with progress */}
      <header className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => router.push("/onboarding/strategy")}
            className="flex items-center gap-1 text-sm text-text-muted hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>
          <span className="text-xs text-text-muted">Passo 2 de 2</span>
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
          <h1 className="text-2xl font-bold">Escolhe o teu estilo visual</h1>
          <p className="text-sm text-text-muted">
            Seleciona 1 a 5 estilos para guiar a criação das tuas imagens.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {stylePresets.map((preset) => {
            const isSelected = selectedStyles.includes(preset.id);
            return (
              <button
                key={preset.id}
                onClick={() => toggleStyle(preset.id)}
                className={`rounded-2xl bg-background-card p-4 text-left shadow-lg border transition ${isSelected
                  ? "border-primary ring-2 ring-primary/50"
                  : "border-white/5 hover:border-white/20"
                  }`}
                type="button"
              >
                <div className="mb-3 h-20 w-full rounded-xl bg-gradient-to-br from-primary/60 to-white/10" />
                <p className="text-sm font-semibold">{preset.title}</p>
                <p className="text-xs text-text-muted">{preset.description}</p>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-text-muted text-center">
          {selectedStyles.length} de 5 selecionados
        </p>

        {error && (
          <p className="rounded-xl bg-red-500/20 px-3 py-2 text-sm text-red-200">
            {error}
          </p>
        )}

        <Button
          onClick={handleSubmit}
          disabled={loading || selectedStyles.length < 1}
          className="w-full"
        >
          {loading ? "A guardar..." : "Criar conta e começar"}
        </Button>
      </main>
    </div>
  );
}
