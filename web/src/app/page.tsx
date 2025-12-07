"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
import { Settings, Bell } from "lucide-react";
import { firestore, firebaseAuth } from "@/lib/firebase/client";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { BottomNav } from "@/components/layout/BottomNav";

type Post = {
  id: string;
  caption?: string;
  pillar?: string;
  source?: string;
  images?: { url: string }[];
  createdAt?: { toDate: () => Date } | string | Date;
};

function formatDate(input: Post["createdAt"]) {
  if (!input) return "";
  if (typeof input === "string") {
    const date = new Date(input);
    return `Generated: ${date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })}`;
  }
  if (input instanceof Date) {
    return `Generated: ${input.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })}`;
  }
  if (input.toDate) {
    const date = input.toDate();
    return `Generated: ${date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })}`;
  }
  return "";
}

function getPillarColor(pillar: string) {
  const colors: Record<string, string> = {
    Educational: "bg-blue-500/20 text-blue-400",
    Promoção: "bg-orange-500/20 text-orange-400",
    Promotion: "bg-orange-500/20 text-orange-400",
    "Behind the Scenes": "bg-teal-500/20 text-teal-400",
    Bastidores: "bg-teal-500/20 text-teal-400",
  };
  return colors[pillar] || "bg-gray-500/20 text-gray-400";
}

function getSourceColor(source: string) {
  if (source === "Autopilot") return "bg-green-500/20 text-green-400";
  return "bg-gray-500/20 text-gray-400";
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = firebaseAuth.currentUser;
    if (!user) {
      setLoading(false);
      setPosts([]);
      return;
    }
    const q = query(
      collection(firestore, "posts"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      const data: Post[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Record<string, unknown>),
      }));
      setPosts(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background-dark text-white flex flex-col">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-background-dark/80 px-4 py-3 backdrop-blur">
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/80 hover:bg-white/10 transition-colors">
            <Settings className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-semibold tracking-tight">Home Feed</h1>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/80 hover:bg-white/10 transition-colors">
            <Bell className="h-5 w-5" />
          </button>
        </header>

        <main className="flex-1 px-4 pb-24 pt-6 space-y-4">
          {loading && (
            <section className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
              <p className="text-sm text-text-muted">A carregar posts...</p>
            </section>
          )}

          {!loading && posts.length === 0 && (
            <section className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
              <p className="text-sm text-text-muted">
                Ainda não tens posts. Gera o primeiro em "Generate".
              </p>
            </section>
          )}

          {posts.map((post) => {
            const imageUrl = post.images?.[0]?.url;
            const pillar = post.pillar || "";
            const source = post.source || "";
            return (
              <div
                key={post.id}
                className="rounded-2xl bg-background-card shadow-lg border border-white/5 overflow-hidden"
              >
                {imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageUrl}
                    alt={post.caption || "Post"}
                    className="w-full aspect-square object-cover"
                  />
                )}
                <div className="p-4 space-y-2">
                  <div className="flex gap-2 flex-wrap">
                    {pillar && (
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${getPillarColor(pillar)}`}
                      >
                        {pillar}
                      </span>
                    )}
                    {source && (
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${getSourceColor(source)}`}
                      >
                        {source}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium leading-normal text-white">
                    {post.caption || "Sem legenda"}
                  </p>
                  <p className="text-xs text-text-muted">
                    {formatDate(post.createdAt)}
                  </p>
                </div>
              </div>
            );
          })}
        </main>

        <BottomNav />
      </div>
    </AuthGuard>
  );
}
