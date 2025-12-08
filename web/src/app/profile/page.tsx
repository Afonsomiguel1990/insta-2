"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { collection, onSnapshot, orderBy, query, where, limit, doc, getDoc } from "firebase/firestore";
import { Pencil, LogOut } from "lucide-react";
import { firestore, firebaseAuth } from "@/lib/firebase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/ui/BackButton";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { BottomNav } from "@/components/layout/BottomNav";



type Post = {
  id: string;
  images?: { url: string }[];
};

type UserData = {
  strategy?: {
    brandName?: string;
    businessType?: string;
    location?: string;
    targetAudience?: string;
    mainObjective?: string;
    products?: string;
  };
  stylePresets?: {
    id: string;
    title: string;
    tags: string[];
  }[];
};

export default function ProfilePage() {
  const router = useRouter();
  const { signOut } = useAuth();
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = firebaseAuth.currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    // Fetch user data
    const fetchUserData = async () => {
      try {
        const userDoc = await getDoc(doc(firestore, "users", user.uid));
        if (userDoc.exists()) {
          setUserData(userDoc.data() as UserData);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();

    // Fetch posts
    const q = query(
      collection(firestore, "posts"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc"),
      limit(6)
    );

    const unsub = onSnapshot(q, (snap) => {
      const data: Post[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Record<string, unknown>),
      }));
      setUserPosts(data);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background-dark px-4 pb-24 pt-8 text-white">
        <header className="mb-6 flex items-center">
          <BackButton href="/" className="mr-4" />
          <h1 className="text-lg font-semibold">Perfil da Marca</h1>
        </header>

        <main className="space-y-4">
          <section className="space-y-3 rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              RESUMO DO NEGÓCIO
            </p>
            {userData?.strategy ? (
              <div className="space-y-2">
                <p className="text-base text-white leading-relaxed font-semibold">
                  {userData.strategy.brandName || "A tua marca"}
                </p>
                <p className="text-sm text-text-muted">
                  {userData.strategy.businessType} em {userData.strategy.location}
                </p>
                <p className="text-sm text-white/80">
                  {userData.strategy.products}
                </p>
                <p className="text-sm text-text-muted">
                  Público: {userData.strategy.targetAudience}
                </p>
              </div>
            ) : (
              <p className="text-sm text-text-muted italic">
                Ainda não definiste a estratégia da tua marca.
              </p>
            )}
          </section>

          <section className="space-y-3 rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              ESTILOS VISUAIS
            </p>
            <div className="flex flex-wrap gap-2">
              {userData?.stylePresets && userData.stylePresets.length > 0 ? (
                userData.stylePresets.map((style) => (
                  <span
                    key={style.id}
                    className="rounded-full bg-primary/20 px-3 py-2 text-xs font-semibold text-white"
                  >
                    {style.title}
                  </span>
                ))
              ) : (
                <span className="text-sm text-text-muted italic">Nenhum estilo selecionado</span>
              )}
            </div>
          </section>

          <section className="space-y-3 rounded-2xl bg-background-card p-4 shadow-lg border border-white/5">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              POSTS GERADOS
            </p>
            {loading ? (
              <p className="text-sm text-text-muted">A carregar...</p>
            ) : userPosts.length === 0 ? (
              <p className="text-sm text-text-muted">
                Ainda não geraste nenhum post.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {userPosts.map((post) => (
                  <div
                    key={post.id}
                    className="aspect-square rounded-xl overflow-hidden bg-background-dark"
                  >
                    {post.images?.[0]?.url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.images[0].url}
                        alt="Post gerado"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          <Button className="w-full gap-x-2">
            <Pencil className="h-4 w-4" />
            <span>Editar Perfil</span>
          </Button>

          <Button
            variant="outline"
            className="w-full gap-x-2 border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300"
            onClick={async () => {
              try {
                await signOut();
                router.push("/sign-in");
              } catch (error) {
                console.error("Erro ao fazer logout:", error);
              }
            }}
          >
            <LogOut className="h-4 w-4" />
            <span>Terminar Sessão</span>
          </Button>
        </main>

        <BottomNav />
      </div>
    </AuthGuard>
  );
}
