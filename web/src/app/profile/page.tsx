"use client";

import { ArrowLeft, Pencil } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { BottomNav } from "@/components/layout/BottomNav";

const pillars = [
  { name: "Educacional", color: "bg-blue-500/20 text-blue-400" },
  { name: "Promoção", color: "bg-orange-500/20 text-orange-400" },
  { name: "Bastidores", color: "bg-teal-500/20 text-teal-400" },
];

const tones = ["Inovador", "Inspirador", "Acessível"];

const visualStyles = [
  {
    id: 1,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCA2jJ9I7EpJFtBYFTp4vZ-TZnBN4rCTtVflzzsdyDIFc4ZFaff2JPWVVbz5vtfYq6fyi487W18fDXRk6ylEOFTldYsMZw-xCbAbQSPVJQLO8kbDkPlQMwad4stVuaKORMMy4pKOptGeyqpkilcWx_-nMEGsW8pNuXmpNnqi6eZX4GFfBGjvmdVGV4YT6eMoTdrhViBBsv76PgAKxKHfM9cq9HgJSOonEVG_bFggMfnCNTVUPsh34v7wWWS9cn8SsCxb_86jnoB5g",
  },
  {
    id: 2,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAF0Q4AIPmQXsF8ibfb09PWmWXC8iHdbi0WXDsvGFN5Or-bY6zPqL21FSaVYBYOfkZWrut1zwT4qxyVyFdwzBsy1eYIN4ZEWbHwm0HX95mDuWpHunbaJY9iahtYZ_oAdQYiC5BjB1bWBa6hTqLKntDH8jsqHo5Kz93jb5sQMvZvTE0Bp8h2S3NUuqO7pojQCeARYwmpNERavbdTeQw0WuDtYh34vzx9V0H4N8TEomNlz5hCnkhaOJ1qa6t5p08r_Kpd6WkMKsS-_g",
  },
  {
    id: 3,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB60ufQuEeliEFLI8OzRpjWiJg4QEn5to1qhbw0-oZ8va3CECAUmCI6avQDa5Wn1SpAonVcReaL6gGVJT9HTW1diLJsu051DSB1Ki-ZUK95WayJYPm1CJoyWQXULxDX5iJAwd43y7gC_jnfawxA_fkmuE7wrjeWLFa1_uMiiTr8F3QDPwfrdjwuD0kkWDxc9YH0VmE9IMA4EKzi2A8rlvn84SH0rk3LCzjyCIPyYa1-Xa8jH4r2N_BvuG0XQVbCMKfsztVbGXg0yg",
  },
];

export default function ProfilePage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background-dark px-4 pb-24 pt-8 text-white">
        <header className="mb-6 flex items-center">
          <Link
            href="/"
            className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-lg font-semibold">Perfil da Marca</h1>
        </header>

        <main className="space-y-4">
          <section className="space-y-3 rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              RESUMO DO NEGÓCIO
            </p>
            <p className="text-base text-white leading-relaxed">
              A Branda é uma startup de IA focada em ajudar criadores de conteúdo
              e pequenas empresas a automatizar e otimizar a sua produção de
              conteúdo para redes sociais.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              TOM DE VOZ
            </p>
            <div className="flex flex-wrap gap-2">
              {tones.map((tone) => (
                <span
                  key={tone}
                  className="rounded-full bg-primary/20 px-3 py-2 text-xs font-semibold text-white"
                >
                  {tone}
                </span>
              ))}
            </div>
          </section>

          <section className="space-y-3 rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              PILARES DE CONTEÚDO
            </p>
            <div className="flex flex-wrap gap-2">
              {pillars.map((pillar) => (
                <span
                  key={pillar.name}
                  className={`rounded-full px-3 py-2 text-xs font-semibold ${pillar.color}`}
                >
                  {pillar.name}
                </span>
              ))}
            </div>
          </section>

          <section className="space-y-3 rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              ESTILO VISUAL
            </p>
            <div className="grid grid-cols-3 gap-3">
              {visualStyles.map((style) => (
                <div
                  key={style.id}
                  className="aspect-square rounded-xl overflow-hidden bg-background-dark"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={style.image}
                    alt={`Visual style ${style.id}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </section>

          <Button className="w-full gap-x-2">
            <Pencil className="h-4 w-4" />
            <span>Editar Perfil</span>
          </Button>
        </main>

        <BottomNav />
      </div>
    </AuthGuard>
  );
}

