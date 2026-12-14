import { Link, usePage } from '@inertiajs/react';
import { type ReactNode, useEffect, useState } from 'react';
import type { SharedProps } from '@/types';

interface AppLayoutProps {
    children: ReactNode;
    title?: string;
}

export default function AppLayout({ children }: AppLayoutProps) {
    const page = usePage<SharedProps>();
    const { auth, name } = page.props;
    const toast = page.flash?.toast;
    const currentUrl = page.url;

    const [visibleToast, setVisibleToast] = useState<string | null>(null);

    useEffect(() => {
        if (typeof toast === 'string' && toast.length > 0) {
            setVisibleToast(toast);
            const timer = window.setTimeout(() => setVisibleToast(null), 4000);
            return () => window.clearTimeout(timer);
        }
    }, [toast]);

    const user = auth?.user;
    const isAdmin = user?.role === 'admin';

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-amber-500/30 selection:text-amber-200">
            <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                    <div className="flex items-center gap-8">
                        <Link
                            href="/movies"
                            className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-zinc-100 transition hover:text-amber-400"
                        >
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 font-mono text-xs font-bold text-amber-400">
                                CV
                            </span>
                            <span>{name || 'CineVault'}</span>
                        </Link>

                        {user && (
                            <nav className="flex items-center gap-1">
                                <Link
                                    href="/movies"
                                    className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                                        currentUrl.startsWith('/movies')
                                            ? 'bg-zinc-800 text-zinc-100'
                                            : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                                    }`}
                                >
                                    Movies
                                </Link>
                                {isAdmin && (
                                    <Link
                                        href="/users"
                                        className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                                            currentUrl.startsWith('/users')
                                                ? 'bg-zinc-800 text-zinc-100'
                                                : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                                        }`}
                                    >
                                        Users & Roles
                                    </Link>
                                )}
                            </nav>
                        )}
                    </div>

                    {user && (
                        <div className="flex items-center gap-3">
                            <div className="hidden items-center gap-2.5 sm:flex">
                                <span className="text-sm text-zinc-300">{user.name}</span>
                                <span
                                    className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider ${
                                        isAdmin
                                            ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                                            : 'border-zinc-700 bg-zinc-900 text-zinc-400'
                                    }`}
                                >
                                    {user.role}
                                </span>
                            </div>

                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="cursor-pointer rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                            >
                                Logout
                            </Link>
                        </div>
                    )}
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
                {visibleToast && (
                    <div
                        role="status"
                        className="mb-6 flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
                    >
                        <span>{visibleToast}</span>
                        <button
                            type="button"
                            onClick={() => setVisibleToast(null)}
                            className="ml-4 cursor-pointer text-xs font-medium text-emerald-300/80 hover:text-emerald-100"
                        >
                            Dismiss
                        </button>
                    </div>
                )}

                {children}
            </main>
        </div>
    );
}
