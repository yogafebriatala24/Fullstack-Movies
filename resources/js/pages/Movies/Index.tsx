import { Head, Link, router } from '@inertiajs/react';
import { type FormEvent, useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import type { Movie } from '@/types';

interface MoviesIndexProps {
    movies: Movie[];
    genres: string[];
    filters: {
        search: string;
        genre: string;
    };
    can: {
        create: boolean;
        manage_users: boolean;
    };
}

function formatDuration(minutes: number): string {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export default function Index({ movies, genres, filters, can }: MoviesIndexProps) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

    function applyFilter(nextSearch: string, nextGenre: string) {
        router.get(
            '/movies',
            {
                ...(nextSearch ? { search: nextSearch } : {}),
                ...(nextGenre ? { genre: nextGenre } : {}),
            },
            { preserveState: true, replace: true },
        );
    }

    function handleSearchSubmit(event: FormEvent) {
        event.preventDefault();
        applyFilter(search.trim(), filters.genre);
    }

    function handleDelete(id: number) {
        router.delete(`/movies/${id}`, {
            onFinish: () => setConfirmDeleteId(null),
        });
    }

    return (
        <AppLayout>
            <Head title="Movies" />

            <div className="space-y-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-amber-400">Catalog</p>
                        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">Movies</h1>
                        <p className="mt-1 text-sm text-zinc-400">
                            {can.create
                                ? 'Manage films, metadata, and catalog entries.'
                                : 'Browse available films in read-only viewer mode.'}
                        </p>
                    </div>

                    {can.create && (
                        <Link
                            href="/movies/create"
                            className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400"
                        >
                            + Add Movie
                        </Link>
                    )}
                </div>

                <div className="flex flex-col gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search title or director..."
                            className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-800 px-3.5 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-700"
                        >
                            Search
                        </button>
                        {(filters.search || filters.genre) && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch('');
                                    applyFilter('', '');
                                }}
                                className="cursor-pointer rounded-xl px-3 py-2 text-xs font-medium text-zinc-400 transition hover:text-zinc-200"
                            >
                                Reset
                            </button>
                        )}
                    </form>

                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => applyFilter(search.trim(), '')}
                            className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                                !filters.genre
                                    ? 'bg-amber-500 text-zinc-950'
                                    : 'bg-zinc-800/80 text-zinc-300 hover:bg-zinc-800'
                            }`}
                        >
                            All
                        </button>
                        {genres.map((genre) => (
                            <button
                                key={genre}
                                type="button"
                                onClick={() => applyFilter(search.trim(), genre)}
                                className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                                    filters.genre === genre
                                        ? 'bg-amber-500 text-zinc-950'
                                        : 'bg-zinc-800/80 text-zinc-300 hover:bg-zinc-800'
                                }`}
                            >
                                {genre}
                            </button>
                        ))}
                    </div>
                </div>

                {movies.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30 px-6 py-16 text-center">
                        <p className="text-base font-medium text-zinc-200">No movies found</p>
                        <p className="mt-1 text-sm text-zinc-400">
                            {filters.search || filters.genre
                                ? 'Try clearing your search or genre filter.'
                                : 'No films have been added to the catalog yet.'}
                        </p>
                        {can.create && !filters.search && !filters.genre && (
                            <Link
                                href="/movies/create"
                                className="mt-5 inline-flex rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400"
                            >
                                Add the first movie
                            </Link>
                        )}
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {movies.map((movie) => (
                            <article
                                key={movie.id}
                                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-zinc-700"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="inline-flex rounded-md border border-zinc-700/80 bg-zinc-800/70 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                                            {movie.genre}
                                        </span>
                                        <span className="font-mono text-xs text-zinc-400">
                                            {movie.release_year} · {formatDuration(movie.duration_minutes)}
                                        </span>
                                    </div>

                                    <h2 className="mt-3 text-lg font-semibold tracking-tight text-white">
                                        <Link href={`/movies/${movie.id}`} className="transition hover:text-amber-400">
                                            {movie.title}
                                        </Link>
                                    </h2>

                                    <p className="mt-0.5 text-xs text-zinc-400">
                                        Directed by <span className="text-zinc-200">{movie.director}</span>
                                    </p>

                                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                                        {movie.synopsis || 'No synopsis provided.'}
                                    </p>
                                </div>

                                <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-3.5">
                                    <Link
                                        href={`/movies/${movie.id}`}
                                        className="text-xs font-medium text-zinc-300 transition hover:text-amber-400"
                                    >
                                        View details →
                                    </Link>

                                    {can.create && (
                                        <div className="flex items-center gap-2">
                                            {confirmDeleteId === movie.id ? (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(movie.id)}
                                                        className="cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-rose-500"
                                                    >
                                                        Confirm
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setConfirmDeleteId(null)}
                                                        className="cursor-pointer rounded-lg border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 hover:bg-zinc-800"
                                                    >
                                                        Cancel
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <Link
                                                        href={`/movies/${movie.id}/edit`}
                                                        className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => setConfirmDeleteId(movie.id)}
                                                        className="cursor-pointer rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
                                                    >
                                                        Delete
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
