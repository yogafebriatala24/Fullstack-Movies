import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import type { Movie } from '@/types';

const GENRES = [
    'Action',
    'Adventure',
    'Animation',
    'Comedy',
    'Crime',
    'Documentary',
    'Drama',
    'Horror',
    'Mystery',
    'Romance',
    'Sci-Fi',
    'Thriller',
];

interface MovieFormProps {
    movie?: Movie;
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
}

export default function MovieForm({ movie, action, method, submitLabel }: MovieFormProps) {
    const { data, setData, post, put, processing, errors } = useForm({
        title: movie?.title ?? '',
        director: movie?.director ?? '',
        genre: movie?.genre ?? 'Drama',
        release_year: movie?.release_year ?? new Date().getFullYear(),
        duration_minutes: movie?.duration_minutes ?? 120,
        synopsis: movie?.synopsis ?? '',
    });

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        if (method === 'put') {
            put(action);
        } else {
            post(action);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8"
        >
            <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                    <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-zinc-200">
                        Title
                    </label>
                    <input
                        id="title"
                        type="text"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        placeholder="e.g. Interstellar"
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                    />
                    {errors.title && <p className="mt-1.5 text-xs text-rose-400">{errors.title}</p>}
                </div>

                <div>
                    <label htmlFor="director" className="mb-1.5 block text-sm font-medium text-zinc-200">
                        Director
                    </label>
                    <input
                        id="director"
                        type="text"
                        value={data.director}
                        onChange={(e) => setData('director', e.target.value)}
                        placeholder="e.g. Christopher Nolan"
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                    />
                    {errors.director && <p className="mt-1.5 text-xs text-rose-400">{errors.director}</p>}
                </div>

                <div>
                    <label htmlFor="genre" className="mb-1.5 block text-sm font-medium text-zinc-200">
                        Genre
                    </label>
                    <select
                        id="genre"
                        value={data.genre}
                        onChange={(e) => setData('genre', e.target.value)}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
                    >
                        {GENRES.map((genre) => (
                            <option key={genre} value={genre}>
                                {genre}
                            </option>
                        ))}
                    </select>
                    {errors.genre && <p className="mt-1.5 text-xs text-rose-400">{errors.genre}</p>}
                </div>

                <div>
                    <label htmlFor="release_year" className="mb-1.5 block text-sm font-medium text-zinc-200">
                        Release Year
                    </label>
                    <input
                        id="release_year"
                        type="number"
                        min={1888}
                        max={2100}
                        value={data.release_year}
                        onChange={(e) => setData('release_year', Number(e.target.value))}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
                    />
                    {errors.release_year && <p className="mt-1.5 text-xs text-rose-400">{errors.release_year}</p>}
                </div>

                <div>
                    <label htmlFor="duration_minutes" className="mb-1.5 block text-sm font-medium text-zinc-200">
                        Duration (minutes)
                    </label>
                    <input
                        id="duration_minutes"
                        type="number"
                        min={1}
                        max={1000}
                        value={data.duration_minutes}
                        onChange={(e) => setData('duration_minutes', Number(e.target.value))}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
                    />
                    {errors.duration_minutes && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.duration_minutes}</p>
                    )}
                </div>

                <div className="sm:col-span-2">
                    <label htmlFor="synopsis" className="mb-1.5 block text-sm font-medium text-zinc-200">
                        Synopsis <span className="text-zinc-500">(optional)</span>
                    </label>
                    <textarea
                        id="synopsis"
                        rows={4}
                        value={data.synopsis}
                        onChange={(e) => setData('synopsis', e.target.value)}
                        placeholder="Short summary of the film..."
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                    />
                    {errors.synopsis && <p className="mt-1.5 text-xs text-rose-400">{errors.synopsis}</p>}
                </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-zinc-800 pt-5">
                <Link
                    href="/movies"
                    className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
                >
                    Cancel
                </Link>
                <button
                    type="submit"
                    disabled={processing}
                    className="cursor-pointer rounded-xl bg-amber-500 px-5 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {processing ? 'Saving...' : submitLabel}
                </button>
            </div>
        </form>
    );
}
