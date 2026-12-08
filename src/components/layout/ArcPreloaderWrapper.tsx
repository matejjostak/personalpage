"use client";

import { ArcRevealHero } from "@/components/ui/arc-preloader-hero";

export function ArcPreloaderWrapper({ children }: { children: React.ReactNode }) {
    return (
        <ArcRevealHero>
            {children}
        </ArcRevealHero>
    );
}
