'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LoadingScreen } from '@/components/layout';
import { SocialCorner } from '@/components/layout/SocialCorner';
import { DeferredMount } from '@/components/ui/DeferredMount';
import { siteConfig } from '@/config/site';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

import AboutSection from "@/components/sections/AboutSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import { HeroVisual } from "@/components/sections/HeroVisual";
import CTASection from "@/components/sections/CTASection";
import { usePreloadState, SKIP_INTRO_QUERY } from "@/components/ui/arc-preloader-hero";


// Only rendered when enabled in siteConfig.sections — code-split so it costs nothing otherwise.
const StatsSection = dynamic(() => import('@/components/sections/StatsSection'));

// ─── Helpers (Keeping Original Design) ───────────────────────────────────────

const MetricCTAHijack = () => {
    const { journal, latestStories } = siteConfig.sections;
    return (
        <>
            {/* Journal & Insights — toggle via siteConfig.sections.journal */}
            {journal && <StatsSection showOnly="top" />}
            <section className="relative">
                {/* Layer 1: Latest Stories / Blog Book Slider (Sticky) — toggle via siteConfig.sections.latestStories */}
                {latestStories && (
                    <div className="sticky top-0 z-0 overflow-hidden">
                        <StatsSection showOnly="bottom" />
                    </div>
                )}

                {/* Layer 2: The CTA Section (Slides Over) */}
                <div className="relative z-20 bg-background dark:bg-black">
                    {/* Top shadow element to prevent downward bleeding into footer */}
                    <div className="absolute top-0 left-0 w-full h-10 dark:shadow-[0_-50px_150px_rgba(0,0,0,0.8)] -z-10" />

                    <div className="h-[10vh]" />
                    <CTASection />
                    <div className="h-20" />
                </div>
            </section>
        </>
    );
};

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function HomePage() {
    const { phase } = usePreloadState();
    const [isLoading, setIsLoading] = useState(true);
    const [isInitialLoadingExit, setIsInitialLoadingExit] = useState(false);
    const [skipAnimation, setSkipAnimation] = useState(false);

    useEffect(() => {
        const hasLoaded = sessionStorage.getItem('portfolioLoaded');
        if (hasLoaded || window.matchMedia(SKIP_INTRO_QUERY).matches) {
            setSkipAnimation(true);
            setIsLoading(false);
        }

        if (typeof window === 'undefined' || !('ResizeObserver' in window)) return;
        // Re-measure scroll-linked animations when the page height really changes
        // (fonts/images arriving). Coalesced: the observer can fire many times in a
        // row and every refresh forces a full layout of a very tall page.
        let lastHeight = document.body.offsetHeight;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const refreshLayout = () => {
            window.dispatchEvent(new Event('resize'));
            ScrollTrigger.refresh();
        };
        const resizeObserver = new ResizeObserver(() => {
            const height = document.body.offsetHeight;
            if (height === lastHeight) return;
            lastHeight = height;
            clearTimeout(timer);
            timer = setTimeout(refreshLayout, 150);
        });
        resizeObserver.observe(document.body);
        window.addEventListener('load', refreshLayout);
        return () => {
            clearTimeout(timer);
            resizeObserver.disconnect();
            window.removeEventListener('load', refreshLayout);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    // Animasikan konten saat LoadingScreen selesai (visit pertama) 
    // ATAU saat arc preloader mulai naik/selesai (visit kedua dst)
    const isReadyToAnimate = isLoading ? isInitialLoadingExit : (phase === "reveal" || phase === "done");

    useEffect(() => {
        if (isReadyToAnimate) {
            const timer = setTimeout(() => {
                ScrollTrigger.refresh();
            }, 1500); // Once, after transition is likely done
            return () => clearTimeout(timer);
        }
    }, [isReadyToAnimate]);

    const handleLoadingComplete = () => {
        setIsLoading(false);
        window.scrollTo({ top: 0, behavior: 'instant' });
        sessionStorage.setItem('portfolioLoaded', 'true');
        setTimeout(() => { ScrollTrigger.refresh(); }, 100);
    };

    const handleExitStart = () => {
        setIsInitialLoadingExit(true);
    };

    return (
        <>
            {isLoading && <LoadingScreen onComplete={handleLoadingComplete} onExitStart={handleExitStart} duration={2500} />}
            <motion.main
                initial={skipAnimation ? false : { opacity: 0, y: 40 }}
                animate={skipAnimation ? { opacity: 1, y: 0 } : (isReadyToAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 })}
                transition={{
                    duration: skipAnimation ? 0 : 1.4,
                    ease: skipAnimation ? "linear" : [0.16, 1, 0.3, 1], // Expo out for snappy yet smooth feel
                    opacity: { duration: skipAnimation ? 0 : 0.8 }
                }}
                // On phones the intro is skipped, so the server-rendered page must be visible
                // before hydration instead of waiting at opacity 0.
                className="relative overflow-x-clip max-md:!opacity-100 max-md:!transform-none motion-reduce:!opacity-100 motion-reduce:!transform-none"
            >
                <HeroVisual isExiting={isReadyToAnimate} />

                <DeferredMount>
                    <ExpertiseSection />
                    <AboutSection />
                    <MetricCTAHijack />
                    <SocialCorner className="fixed bottom-12 right-12 z-[30]" />
                </DeferredMount>
            </motion.main>
        </>
    );
}
