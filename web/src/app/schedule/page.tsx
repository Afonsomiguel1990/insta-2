"use client";

import { useEffect, useState } from "react";
import { collection, query, where, getDocs, orderBy, Timestamp } from "firebase/firestore";
import { firestore, firebaseAuth } from "@/lib/firebase/client";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { BottomNav } from "@/components/layout/BottomNav";

type ScheduledPost = {
  id: string;
  caption: string;
  pillar: string;
  source: string;
  scheduledFor: Date;
  imageUrl?: string;
};

export default function SchedulePage() {
  const [posts, setPosts] = useState<ScheduledPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  // Get current month days
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const currentDay = now.getDate();

  useEffect(() => {
    async function fetchScheduledPosts() {
      const user = firebaseAuth.currentUser;
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const postsRef = collection(firestore, "posts");
        const q = query(
          postsRef,
          where("userId", "==", user.uid),
          orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(q);
        const scheduledPosts: ScheduledPost[] = [];

        snapshot.forEach((doc) => {
          const data = doc.data();

          // Parse scheduledFor date
          let scheduledFor: Date | null = null;
          if (data.scheduledFor) {
            if (data.scheduledFor instanceof Timestamp) {
              scheduledFor = data.scheduledFor.toDate();
            } else if (typeof data.scheduledFor === "string") {
              scheduledFor = new Date(data.scheduledFor);
            }
          }

          // Only include posts that are scheduled
          if (scheduledFor) {
            scheduledPosts.push({
              id: doc.id,
              caption: data.caption || "Sem legenda",
              pillar: data.pillar || "",
              source: data.source || "Manual",
              scheduledFor,
              imageUrl: data.images?.[0]?.url,
            });
          }
        });

        setPosts(scheduledPosts);
      } catch (error) {
        console.error("Error fetching scheduled posts:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchScheduledPosts();
  }, []);

  // Filter posts for selected day
  const postsForSelectedDay = selectedDay
    ? posts.filter((p) => {
      const postDay = p.scheduledFor.getDate();
      const postMonth = p.scheduledFor.getMonth();
      return postDay === selectedDay && postMonth === now.getMonth();
    })
    : [];

  // Get days that have scheduled posts
  const daysWithPosts = new Set(
    posts
      .filter((p) => p.scheduledFor.getMonth() === now.getMonth())
      .map((p) => p.scheduledFor.getDate())
  );

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background-dark px-4 pb-24 pt-8 text-white">
        <header className="mb-6 flex items-center justify-center">
          <h1 className="text-lg font-semibold">
            Calendário - {now.toLocaleDateString("pt-PT", { month: "long", year: "numeric" })}
          </h1>
        </header>

        <main className="space-y-6">
          <section className="rounded-2xl bg-background-card p-4 border border-white/5 shadow-lg">
            <div className="grid grid-cols-7 gap-2 text-center text-sm">
              {["D", "S", "T", "Q", "Q", "S", "S"].map((day, i) => (
                <div key={i} className="text-text-muted text-xs font-semibold py-1">
                  {day}
                </div>
              ))}
              {days.map((day) => {
                const hasPost = daysWithPosts.has(day);
                const isSelected = selectedDay === day;
                const isToday = day === currentDay;

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`rounded-full px-2 py-2 text-sm transition ${isSelected
                        ? "bg-primary text-white"
                        : isToday
                          ? "bg-white/20 text-white"
                          : hasPost
                            ? "bg-primary/30 text-white"
                            : "bg-white/5 text-white/60 hover:bg-white/10"
                      }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-3">
            {loading && (
              <div className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
                <p className="text-sm text-text-muted">A carregar posts agendados...</p>
              </div>
            )}

            {!loading && selectedDay === null && (
              <div className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
                <p className="text-sm text-text-muted">
                  Seleciona um dia para ver os posts agendados.
                </p>
              </div>
            )}

            {!loading && selectedDay !== null && postsForSelectedDay.length === 0 && (
              <div className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
                <p className="text-sm text-text-muted">
                  Nenhum post agendado para dia {selectedDay}.
                </p>
              </div>
            )}

            {postsForSelectedDay.map((post) => (
              <div
                key={post.id}
                className="rounded-2xl bg-background-card p-4 shadow-lg border border-white/5"
              >
                <div className="flex gap-3">
                  {post.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.imageUrl}
                      alt=""
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-semibold line-clamp-2">{post.caption}</p>
                    <p className="text-xs text-text-muted mt-1">
                      {post.scheduledFor.toLocaleTimeString("pt-PT", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      • {post.source}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </section>
        </main>

        <BottomNav />
      </div>
    </AuthGuard>
  );
}
