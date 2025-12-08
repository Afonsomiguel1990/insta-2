"use client";

import { useEffect, useState } from "react";
import { collection, query, where, getDocs, doc, getDoc, Timestamp } from "firebase/firestore";
import { firestore, firebaseAuth } from "@/lib/firebase/client";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { BottomNav } from "@/components/layout/BottomNav";

type Stats = {
  postsThisMonth: number;
  carousels: number;
  singles: number;
  creditsUsed: number;
  creditsRemaining: number;
};

export default function AnalyticsPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const user = firebaseAuth.currentUser;
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        // Get start of current month
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        // Query posts for this user this month
        const postsRef = collection(firestore, "posts");
        const q = query(
          postsRef,
          where("userId", "==", user.uid)
        );

        const snapshot = await getDocs(q);

        let postsThisMonth = 0;
        let carousels = 0;
        let singles = 0;
        let creditsUsed = 0;

        snapshot.forEach((doc) => {
          const data = doc.data();
          const createdAt = data.createdAt;

          // Check if post is from this month
          let postDate: Date | null = null;
          if (createdAt instanceof Timestamp) {
            postDate = createdAt.toDate();
          } else if (typeof createdAt === "string") {
            postDate = new Date(createdAt);
          }

          if (postDate && postDate >= startOfMonth) {
            postsThisMonth++;

            if (data.type === "carousel") {
              carousels++;
            } else {
              singles++;
            }

            creditsUsed += data.creditsUsed || 0;
          }
        });

        // Get user's remaining credits
        const userDoc = await getDoc(doc(firestore, "users", user.uid));
        const userData = userDoc.data();
        const creditsRemaining = typeof userData?.credits === "number"
          ? userData.credits
          : 30; // Default

        setStats({
          postsThisMonth,
          carousels,
          singles,
          creditsUsed,
          creditsRemaining,
        });
      } catch (error) {
        console.error("Error fetching analytics:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const displayStats = [
    { label: "Posts este mês", value: stats?.postsThisMonth ?? "-" },
    { label: "Carrosséis", value: stats?.carousels ?? "-" },
    { label: "Singles", value: stats?.singles ?? "-" },
    { label: "Créditos usados", value: stats?.creditsUsed ?? "-" },
    { label: "Créditos restantes", value: stats?.creditsRemaining ?? "-" },
  ];

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background-dark px-4 pb-24 pt-8 text-white">
        <header className="mb-6 flex items-center justify-center">
          <h1 className="text-lg font-semibold">Analytics</h1>
        </header>

        <main className="space-y-4">
          {loading ? (
            <div className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
              <p className="text-sm text-text-muted">A carregar estatísticas...</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {displayStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5"
                >
                  <p className="text-xs text-text-muted mb-2">{stat.label}</p>
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          )}

          <section className="rounded-2xl bg-background-card p-6 shadow-lg border border-white/5">
            <p className="text-sm text-text-muted text-center">
              📊 Gráficos detalhados em breve
            </p>
          </section>
        </main>

        <BottomNav />
      </div>
    </AuthGuard>
  );
}
