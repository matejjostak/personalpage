import { NextResponse } from 'next/server';

// The original template redirected all mobile visitors to the previous author's
// separate mobile site. That redirect is removed; every request is served normally.
export function proxy() {
    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
    ],
};
