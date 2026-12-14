import { Head, Link } from '@inertiajs/react';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <>
            <Head title={`${error.status} Error`} />
            <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-zinc-100">
                <main className="flex flex-col items-center gap-6 text-center">
                    <div className="flex items-center gap-4 text-zinc-400">
                        <span className="border-r border-zinc-800 pr-4 font-mono text-2xl font-semibold text-amber-400">
                            {error.status}
                        </span>
                        <p className="text-sm text-zinc-300">{error.message}</p>
                    </div>
                    <Link
                        href="/movies"
                        className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800"
                    >
                        Back to Movies
                    </Link>
                </main>
            </div>
        </>
    );
}
