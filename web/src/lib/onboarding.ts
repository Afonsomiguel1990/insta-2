import { doc, setDoc } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import { User } from "firebase/auth";

const STRATEGY_KEY = "branda_onboarding_strategy";
const STYLE_KEY = "branda_onboarding_style";

interface StylePreset {
    id: string;
    title: string;
    tags: string[];
}

interface StrategyData {
    brandName?: string;
    businessType?: string;
    location?: string;
    targetAudience?: string;
    mainObjective?: string;
    products?: string;
}

/**
 * Transfers onboarding data from localStorage to Firestore after user registration.
 * Clears localStorage after successful transfer.
 */
export async function transferOnboardingData(user: User): Promise<boolean> {
    const strategyRaw = localStorage.getItem(STRATEGY_KEY);
    const styleRaw = localStorage.getItem(STYLE_KEY);

    // Check if there's any onboarding data to transfer
    const hasData = strategyRaw || styleRaw;

    if (!hasData) {
        return false;
    }

    let strategy: StrategyData = {};
    let stylePresets: StylePreset[] = [];

    try {
        if (strategyRaw) {
            strategy = JSON.parse(strategyRaw);
        }
        if (styleRaw) {
            stylePresets = JSON.parse(styleRaw);
        }
    } catch (e) {
        console.error("Error parsing onboarding data:", e);
        return false;
    }

    try {
        const userRef = doc(firestore, "users", user.uid);
        await setDoc(
            userRef,
            {
                strategy: {
                    brandName: strategy.brandName || "",
                    businessType: strategy.businessType || "",
                    location: strategy.location || "",
                    targetAudience: strategy.targetAudience || "",
                    mainObjective: strategy.mainObjective || "",
                    products: strategy.products || "",
                },
                stylePresets,
                onboardingCompleted: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
            { merge: true }
        );

        // Clear localStorage after successful transfer
        localStorage.removeItem(STRATEGY_KEY);
        localStorage.removeItem(STYLE_KEY);

        return true;
    } catch (e) {
        console.error("Error saving onboarding data to Firestore:", e);
        return false;
    }
}

/**
 * Checks if there's pending onboarding data in localStorage
 */
export function hasPendingOnboardingData(): boolean {
    const strategyRaw = localStorage.getItem(STRATEGY_KEY);
    const styleRaw = localStorage.getItem(STYLE_KEY);
    return !!(strategyRaw || styleRaw);
}
