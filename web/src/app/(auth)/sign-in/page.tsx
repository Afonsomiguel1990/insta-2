"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GuestGuard } from "@/components/auth/GuestGuard";
import { useAuth } from "@/hooks/useAuth";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signInWithEmail } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmail(email, password);
      // Auth guard will handle redirect
    } catch (error) {
      console.error(error);
      alert("Erro ao entrar. Verifique suas credenciais.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <GuestGuard>
      <div className="min-h-screen flex items-center justify-center bg-background-dark p-4 font-display">
        <div className="w-full max-w-md space-y-8">
          {/* Logo / Header */}
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-[#FCD34D] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-yellow-500/20">
              {/* Moon/Banana Icon Placeholder - using SVG */}
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="white" fillOpacity="0.2" />
                <path d="M9.5 14.5C9.5 14.5 10.5 16.5 14.5 14.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">
              Aprimore suas fotos com IA
            </h1>
          </div>

          {/* Toggle Login/Sign Up (Visual only for now matching header) */}
          <div className="bg-white/5 p-1 rounded-xl flex text-sm font-medium">
            <button className="flex-1 py-2 text-white bg-white/10 rounded-lg shadow-sm">
              Entrar
            </button>
            <Link href="/sign-up" className="flex-1 py-2 text-gray-400 text-center hover:text-white transition-colors">
              Criar Conta
            </Link>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Email</label>
              <input
                type="email"
                placeholder="Digite seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-[#2A2A35] border border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary text-white placeholder-gray-500 outline-none transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Senha</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-[#2A2A35] border border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary text-white placeholder-gray-500 outline-none transition-all"
                  required
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                  <span className="material-symbols-outlined text-xl">visibility</span>
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button type="button" className="text-xs text-[#FCD34D] hover:underline">
                Esqueci a Senha?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-[#FCD34D] hover:bg-[#E6C23C] text-black font-bold rounded-xl transition-colors shadow-lg shadow-yellow-500/10"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <div className="relative flex items-center gap-4 py-2">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-xs text-gray-500 uppercase tracking-widest">OU</span>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <div className="space-y-3">
            {/* Apple Mock */}
            <button className="w-full h-12 bg-[#1A1A20] hover:bg-[#25252E] text-white font-medium rounded-xl flex items-center justify-center gap-3 transition-colors border border-white/5">
              <span className="material-symbols-outlined">apple</span>
              Continuar com Apple
            </button>
            <GoogleSignInButton />
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-500 leading-relaxed max-w-[280px] mx-auto">
              Ao continuar, você concorda com nossos
              <br />
              <Link href="#" className="font-bold hover:text-white transition-colors">Termos de Serviço</Link> e <Link href="#" className="font-bold hover:text-white transition-colors">Política de Privacidade</Link>.
            </p>
          </div>
        </div>
      </div>
    </GuestGuard>
  );
}
