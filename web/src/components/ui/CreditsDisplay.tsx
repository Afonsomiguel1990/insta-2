"use client";

import { useEffect, useState } from "react";
import { Coins } from "lucide-react";
import { firebaseAuth } from "@/lib/firebase/client";

export function CreditsDisplay() {
    const [credits, setCredits] = useState<number | null>(null);

    useEffect(() => {
        const fetchCredits = async () => {
            const user = firebaseAuth.currentUser;
            if (!user) return;

            try {
                const token = await user.getIdToken();
                const res = await fetch("/api/credits", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (res.ok) {
                    const data = await res.json();
                    setCredits(data.credits);
                }
            } catch (error) {
                console.error("Failed to fetch credits:", error);
            }
        };

        fetchCredits();
    }, []);

    if (credits === null) {
        return (
            <div className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5">
                <Coins className="h-4 w-4 text-yellow-400" />
                <span className="text-sm font-medium text-white/60">...</span>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5">
            <Coins className="h-4 w-4 text-yellow-400" />
            <span className="text-sm font-medium text-white">{credits}</span>
        </div>
    );
}
