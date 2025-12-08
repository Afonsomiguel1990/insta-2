"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { transferOnboardingData } from "@/lib/onboarding";
import { firebaseAuth } from "@/lib/firebase/client";

export function GoogleSignInButton() {
  const [loading, setLoading] = useState(false);
  const { signInWithGoogle } = useAuth();
  const router = useRouter();

  const handleSignIn = async () => {
    try {
      setLoading(true);
      await signInWithGoogle();

      // Transfer onboarding data from localStorage to Firestore
      const user = firebaseAuth.currentUser;
      if (user) {
        await transferOnboardingData(user);
      }

      router.push("/dashboard");
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      alert("Erro ao fazer login. Tenta novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant="secondary"
      onClick={handleSignIn}
      disabled={loading}
      className="w-full gap-x-3"
    >
      <Image
        alt="Google logo"
        width={20}
        height={20}
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAF0Q4AIPmQXsF8ibfb09PWmWXC8iHdbi0WXDsvGFN5Or-bY6zPqL21FSaVYBYOfkZWrut1zwT4qxyVyFdwzBsy1eYIN4ZEWbHwm0HX95mDuWpHunbaJY9iahtYZ_oAdQYiC5BjB1bWBa6hTqLKntDH8jsqHo5Kz93jb5sQMvZvTE0Bp8h2S3NUuqO7pojQCeARYwmpNERavbdTeQw0WuDtYh34vzx9V0H4N8TEomNlz5hCnkhaOJ1qa6t5p08r_Kpd6WkMKsS-_g"
      />
      <span className="truncate">
        {loading ? "A carregar..." : "Continue with Google"}
      </span>
    </Button>
  );
}
