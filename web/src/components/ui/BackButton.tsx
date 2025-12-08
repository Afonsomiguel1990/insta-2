"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface BackButtonProps {
    href?: string;
    className?: string;
}

export function BackButton({ href = "/", className }: BackButtonProps) {
    return (
        <Link
            href={href}
            className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors",
                className
            )}
        >
            <ArrowLeft className="h-5 w-5" />
        </Link>
    );
}
