'use client';

import React, { Suspense } from 'react';

interface DeferredMountProps {
    children: React.ReactNode;
    fallback?: React.ReactNode;
}

// The sections below the hero used to be left out of the server HTML entirely, so
// search engines and AI crawlers that do not run JavaScript saw an almost empty page.
// They are now server-rendered; the Suspense boundary lets React hydrate them
// separately from (and after) the hero, so the intro animation stays smooth.
export function DeferredMount({ children, fallback = null }: DeferredMountProps) {
    return <Suspense fallback={fallback}>{children}</Suspense>;
}
