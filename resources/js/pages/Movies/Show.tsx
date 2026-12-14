import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import type { Movie } from '@/types';

interface ShowMovieProps {
    movie: Movie;
    can: {
        update: boolean;
        delete: boolean;
    };
}

export default function Show({ movie, can }: ShowMovieProps) {
    const [confirmingDelete, setConfirmingDelete] = useState(false);

    return (
        <AppLayout>
            <Head title={movie.title} />

            <div className="mx-auto max-w-3xl space-y-6">
                <Link
                    href="/movies"
                    className="inline-block text-xs font-medium text-zinc-400 transition hover:text-zinc-200"
                >
                    ← Back to Movies
                </Link>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <span className="inline-flex rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-300">
                                {movie.genre}
                            </span>
                            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">{movie.title}</h1>
                            <p className="mt-1 text-sm text-zinc-400">
                                Directed by <span className="text-zinc-200">{movie.director}</span>
                            </p>
                        </div>

                        {(can.update || can.delete) && (
                            <div className="flex items-center gap-2">
                                {can.update && (
                                    <Link
                                        href={`/movies/${movie.id}/edit`}
                                        className="rounded-xl border border-zinc-700 bg-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-100 transition hover:bg-zinc-700"
                                    >
                                        Edit
                                    </Link>
                                )}
                                {can.delete &&
                                    (confirmingDelete ? (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => router.delete(`/movies/${movie.id}`)}
                                                className="cursor-pointer rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-rose-500"
                                            >
                                                Confirm Delete
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setConfirmingDelete(false)}
                                                className="cursor-pointer rounded-xl border border-zinc-700 px-3.5 py-2 text-xs text-zinc-300 hover:bg-zinc-800"
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => setConfirmingDelete(true)}
                                            className="cursor-pointer rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
                                        >
                                            Delete
                                        </button>
                                    ))}
                            </div>
                        )}
                    </div>

                    <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-zinc-800 py-5 sm:grid-cols-3">
                        <div>
                            <dt className="text-xs text-zinc-500">Release Year</dt>
                            <dd className="mt-1 font-mono text-base font-medium text-zinc-100">{movie.release_year}</dd>
                        </div>
                        <div>
                            <dt className="text-xs text-zinc-500">Duration</dt>
                            <dd className="mt-1 font-mono text-base font-medium text-zinc-100">
                                {movie.duration_minutes} min
                            </dd>
                        </div>
                        <div>
                            <dt className="text-xs text-zinc-500">Genre</dt>
                            <dd className="mt-1 text-base font-medium text-zinc-100">{movie.genre}</dd>
                        </div>
                    </dl>

                    <div className="mt-6">
                        <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-500">Synopsis</h2>
                        <p className="mt-2 leading-relaxed text-zinc-300">
                            {movie.synopsis || 'No synopsis available for this film.'}
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
