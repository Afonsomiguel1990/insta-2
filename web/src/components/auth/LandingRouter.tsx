"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

/**
 * Landing page that routes users based on auth status:
 * - Unauthenticated → /onboarding/strategy
 * - Authenticated → renders children (home feed)
 */
export function LandingRouter({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [shouldRender, setShouldRender] = useState(false);

    useEffect(() => {
        if (loading) return;

        if (!user) {
            // Not logged in - redirect to onboarding
            router.push("/onboarding/strategy");
        } else {
            // Logged in - render the app
            setShouldRender(true);
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background-dark text-white">
                <div className="text-center">
                    <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
                    <p className="text-sm text-text-muted">A carregar...</p>
                </div>
            </div>
        );
    }

    if (!shouldRender) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background-dark text-white">
                <div className="text-center">
                    <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
                    <p className="text-sm text-text-muted">A redirecionar...</p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
