import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        post('/login');
    }

    function fillDemo(email: string) {
        setData({
            email,
            password: 'password',
            remember: true,
        });
    }

    return (
        <>
            <Head title="Sign In" />
            <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4 py-12 text-zinc-100">
                <div className="w-full max-w-md space-y-6">
                    <div className="text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 font-mono text-sm font-bold text-amber-400">
                            CV
                        </div>
                        <h1 className="text-2xl font-semibold tracking-tight text-white">CineVault</h1>
                        <p className="mt-1.5 text-sm text-zinc-400">Sign in to browse or manage the movie catalog.</p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-7"
                    >
                        <div>
                            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-zinc-200">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="admin@example.com"
                                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                            />
                            {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-zinc-200">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                autoComplete="current-password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="••••••••"
                                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                            />
                            {errors.password && <p className="mt-1.5 text-xs text-rose-400">{errors.password}</p>}
                        </div>

                        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-zinc-400">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="h-4 w-4 rounded border-zinc-700 bg-zinc-950 accent-amber-500"
                            />
                            <span>Keep me signed in</span>
                        </label>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full cursor-pointer rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {processing ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4">
                        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-400">
                            Demo Accounts (password: <code className="text-zinc-200">password</code>)
                        </p>
                        <div className="grid grid-cols-2 gap-2.5">
                            <button
                                type="button"
                                onClick={() => fillDemo('admin@example.com')}
                                className="cursor-pointer rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-left transition hover:bg-amber-500/20"
                            >
                                <div className="text-xs font-semibold text-amber-300">Admin</div>
                                <div className="truncate font-mono text-[11px] text-zinc-400">admin@example.com</div>
                            </button>

                            <button
                                type="button"
                                onClick={() => fillDemo('viewer@example.com')}
                                className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-left transition hover:bg-zinc-800"
                            >
                                <div className="text-xs font-semibold text-zinc-200">Viewer</div>
                                <div className="truncate font-mono text-[11px] text-zinc-400">viewer@example.com</div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
