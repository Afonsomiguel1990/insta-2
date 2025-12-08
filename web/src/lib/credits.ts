import { getAdminDb } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

const DEFAULT_CREDITS = 3; // Trial credits (before paid subscription)

// Credits per plan
export const PLAN_CREDITS = {
    starter: 30,
    pro: 80,
    agency: 250,
} as const;

/**
 * Get current credits for a user
 */
export async function getCredits(uid: string): Promise<number> {
    const db = getAdminDb();
    const userDoc = await db.collection("users").doc(uid).get();

    if (!userDoc.exists) {
        return DEFAULT_CREDITS;
    }

    const data = userDoc.data();
    return typeof data?.credits === "number" ? data.credits : DEFAULT_CREDITS;
}

/**
 * Check if user has enough credits
 */
export async function hasCredits(uid: string, required: number): Promise<boolean> {
    const current = await getCredits(uid);
    return current >= required;
}

/**
 * Consume credits for a user
 * Returns true if successful, false if insufficient credits
 */
export async function consumeCredits(
    uid: string,
    amount: number
): Promise<boolean> {
    const db = getAdminDb();
    const userRef = db.collection("users").doc(uid);

    try {
        const result = await db.runTransaction(async (transaction) => {
            const userDoc = await transaction.get(userRef);
            const data = userDoc.data();

            // If user doc doesn't exist or has no credits field, initialize with DEFAULT_CREDITS
            const currentCredits = typeof data?.credits === "number"
                ? data.credits
                : DEFAULT_CREDITS;

            if (currentCredits < amount) {
                return false; // Insufficient credits
            }

            const newCredits = currentCredits - amount;

            transaction.set(
                userRef,
                {
                    credits: newCredits,
                    lastCreditUsage: new Date().toISOString(),
                },
                { merge: true }
            );

            return true;
        });

        return result;
    } catch (error) {
        console.error("Error consuming credits:", error);
        return false;
    }
}

/**
 * Add credits to a user (for subscription renewal)
 */
export async function addCredits(uid: string, amount: number): Promise<void> {
    const db = getAdminDb();
    await db.collection("users").doc(uid).set(
        {
            credits: FieldValue.increment(amount),
            lastCreditAddition: new Date().toISOString(),
        },
        { merge: true }
    );
}

/**
 * Set credits to a specific amount (for plan changes)
 */
export async function setCredits(uid: string, amount: number): Promise<void> {
    const db = getAdminDb();
    await db.collection("users").doc(uid).set(
        {
            credits: amount,
            creditsResetAt: new Date().toISOString(),
        },
        { merge: true }
    );
}

// Credit costs
export const CREDIT_COSTS = {
    single: 1,
    carousel: 4,
} as const;
