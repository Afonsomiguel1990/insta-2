"use client";

import { useState } from "react";
import { firebaseAuth } from "@/lib/firebase/client";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { BottomNav } from "@/components/layout/BottomNav";
import { Button } from "@/components/ui/button";
import { GenerationProgress } from "@/components/ui/GenerationProgress";
import { CreditsDisplay } from "@/components/ui/CreditsDisplay";
import { BackButton } from "@/components/ui/BackButton";

const objectives = ["Educar", "Promover", "Inspirar", "Bastidores"];

const styles = [
  { id: "style-1", label: "Preset 1" },
  { id: "style-2", label: "Preset 2" },
  { id: "style-3", label: "Preset 3" },
];

type GenerateResponse = {
  id: string;
  caption: string;
  cta: string;
  imageUrl: string;
  pillar: string;
};

export default function GeneratePage() {
  const [objective, setObjective] = useState(objectives[0]);
  const [topic, setTopic] = useState("");
  const [styleChoice, setStyleChoice] = useState(styles[0].id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerateResponse | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const user = firebaseAuth.currentUser;
      const token = await user?.getIdToken();

      const res = await fetch("/api/generate-post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          topic,
          pillar: objective,
          styleTags: [styleChoice],
          tone: "informal",
        }),
      });

      if (!res.ok) {
        throw new Error("Falha ao gerar post");
      }

      const data = (await res.json()) as GenerateResponse;
      setResult(data);
    } catch {
      setError("Não foi possível gerar o post. Tenta novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background-dark px-4 pb-24 pt-8 text-white">
        <header className="mb-6 flex items-center justify-between">
          <BackButton href="/" />
          <h1 className="text-lg font-semibold">Criar novo post</h1>
          <CreditsDisplay />
        </header>

        <main className="space-y-6">
          <section className="rounded-2xl bg-background-card p-4 border border-white/5 shadow-lg">
            <p className="mb-3 text-sm font-semibold">Passo 1</p>
            <p className="mb-4 text-base font-semibold">Qual o objetivo?</p>
            <div className="flex flex-wrap gap-2">
              {objectives.map((item) => (
                <button
                  key={item}
                  onClick={() => setObjective(item)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${objective === item
                    ? "bg-primary text-white"
                    : "bg-white/5 text-white hover:bg-white/10"
                    }`}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-background-card p-4 border border-white/5 shadow-lg">
            <p className="mb-3 text-sm font-semibold">Passo 2</p>
            <p className="mb-2 text-base font-semibold">
              Descreve o que precisas
            </p>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="min-h-[120px] w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-primary"
              placeholder="Ex: Cria um post sobre os benefícios do meu novo produto..."
            />
          </section>

          <section className="rounded-2xl bg-background-card p-4 border border-white/5 shadow-lg">
            <p className="mb-3 text-sm font-semibold">Passo 3</p>
            <p className="mb-4 text-base font-semibold">Escolhe um estilo visual</p>
            <div className="grid grid-cols-3 gap-3">
              {styles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setStyleChoice(style.id)}
                  className={`flex h-24 flex-col items-center justify-center rounded-xl text-sm font-semibold transition ${styleChoice === style.id
                    ? "bg-primary/80 text-white"
                    : "bg-white/5 text-white hover:bg-white/10"
                    }`}
                  type="button"
                >
                  <span className="mb-2 h-10 w-10 rounded-full bg-primary/60" />
                  {style.label}
                </button>
              ))}
            </div>
          </section>

          <Button
            onClick={handleSubmit}
            disabled={loading || !topic}
            className="w-full"
          >
            {loading ? "A gerar..." : "Gerar post"}
          </Button>

          <GenerationProgress isGenerating={loading} />

          {error && (
            <p className="rounded-xl bg-red-500/20 px-3 py-2 text-sm text-red-200">
              {error}
            </p>
          )}

          {result && (
            <section className="space-y-3 rounded-2xl bg-background-card p-4 border border-white/5 shadow-lg">
              <p className="text-sm font-semibold text-text-muted">Resultado</p>
              <div className="overflow-hidden rounded-2xl bg-black/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={result.imageUrl}
                  alt="Imagem gerada"
                  className="w-full"
                />
              </div>
              <p className="text-base font-semibold">Caption</p>
              <p className="text-sm text-text-muted whitespace-pre-wrap">
                {result.caption}
              </p>
              <p className="text-sm font-semibold">CTA</p>
              <p className="text-sm text-text-muted">{result.cta}</p>
            </section>
          )}
        </main>
        <BottomNav />
      </div>
    </AuthGuard>
  );
}

