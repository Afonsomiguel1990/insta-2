"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { firebaseAuth } from "@/lib/firebase/client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { transferOnboardingData } from "@/lib/onboarding";

interface EmailAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "signin" | "signup";
}

export function EmailAuthModal({ isOpen, onClose, mode }: EmailAuthModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let userCredential;
      if (mode === "signup") {
        userCredential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
      } else {
        userCredential = await signInWithEmailAndPassword(firebaseAuth, email, password);
      }

      // Transfer onboarding data from localStorage to Firestore
      if (userCredential.user) {
        await transferOnboardingData(userCredential.user);
      }

      router.push("/");
      onClose();
    } catch (err: unknown) {
      console.error("Erro na autenticação:", err);
      const firebaseError = err as { code?: string };
      if (firebaseError.code === "auth/email-already-in-use") {
        setError("Este email já está em uso. Tenta fazer login.");
      } else if (firebaseError.code === "auth/invalid-email") {
        setError("Email inválido.");
      } else if (firebaseError.code === "auth/weak-password") {
        setError("A password deve ter pelo menos 6 caracteres.");
      } else if (firebaseError.code === "auth/user-not-found") {
        setError("Utilizador não encontrado. Verifica o email.");
      } else if (firebaseError.code === "auth/wrong-password") {
        setError("Password incorreta.");
      } else {
        setError("Erro ao fazer autenticação. Tenta novamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-md rounded-2xl bg-background-card border border-white/10 p-6 shadow-lg">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 hover:bg-white/10 transition-colors"
        >
          <X className="h-5 w-5 text-white" />
        </button>

        <h2 className="text-2xl font-bold mb-2 text-white">
          {mode === "signup" ? "Criar conta" : "Entrar"}
        </h2>
        <p className="text-sm text-text-muted mb-6">
          {mode === "signup"
            ? "Cria uma conta para começar a gerar conteúdo"
            : "Introduz as tuas credenciais para entrar"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-white">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@exemplo.com"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-text-muted outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-white">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-text-muted outline-none focus:border-primary"
            />
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/20 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full">
            {loading
              ? "A processar..."
              : mode === "signup"
                ? "Criar conta"
                : "Entrar"}
          </Button>
        </form>
      </div>
    </div>
  );
}
