"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
import { firestore, firebaseAuth } from "@/lib/firebase/client";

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
  if (typeof input === "string") return new Date(input).toLocaleDateString();
  if (input instanceof Date) return input.toLocaleDateString();
  if (input.toDate) return input.toDate().toLocaleDateString();
  return "";
}

export default function LibraryPage() {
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
    <div className="min-h-screen bg-background-dark px-4 pb-16 pt-8 text-white">
      <header className="mb-6 flex items-center justify-between">
        <div className="h-10 w-10 rounded-full bg-white/5" />
        <h1 className="text-lg font-semibold">Biblioteca</h1>
        <div className="h-10 w-10 rounded-full bg-white/5" />
      </header>

      <main className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Filters
          </span>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
            Pillar
          </span>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
            Type
          </span>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
            Status
          </span>
        </div>

        {loading && (
          <p className="text-sm text-text-muted">A carregar biblioteca...</p>
        )}

        {!loading && posts.length === 0 && (
          <p className="text-sm text-text-muted">
            Ainda não tens posts. Gera o primeiro em “Generate”.
          </p>
        )}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {posts.map((item) => {
            const imageUrl = item.images?.[0]?.url;
            return (
              <div
                key={item.id}
                className="aspect-square rounded-3xl bg-background-card p-3 shadow-lg border border-white/5"
              >
                <div className="mb-3 h-3/5 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-primary/50 to-white/10">
                  {imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imageUrl} alt={item.caption || "Post"} className="h-full w-full object-cover" />
                  )}
                </div>
                <p className="text-sm font-semibold line-clamp-2">
                  {item.caption || "Sem legenda"}
                </p>
                <p className="text-xs text-text-muted">
                  {formatDate(item.createdAt)}
                </p>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

