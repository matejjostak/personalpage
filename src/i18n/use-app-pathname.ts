'use client';

import { usePathname } from 'next/navigation';
import { splitLocale } from './settings';

/** Current pathname without the language prefix ("/en/contact" → "/contact"). */
export function useAppPathname(): string {
    return splitLocale(usePathname() || '/').path;
}
