import { Head, Link } from '@inertiajs/react';
import MovieForm from '@/components/MovieForm';
import AppLayout from '@/layouts/AppLayout';
import type { Movie } from '@/types';

interface EditMovieProps {
    movie: Movie;
}

export default function Edit({ movie }: EditMovieProps) {
    return (
        <AppLayout>
            <Head title={`Edit ${movie.title}`} />

            <div className="mx-auto max-w-2xl space-y-6">
                <div>
                    <Link href="/movies" className="text-xs font-medium text-zinc-400 transition hover:text-zinc-200">
                        ← Back to Movies
                    </Link>
                    <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">Edit Movie</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Update details for <span className="text-zinc-200">{movie.title}</span>.
                    </p>
                </div>

                <MovieForm movie={movie} action={`/movies/${movie.id}`} method="put" submitLabel="Save Changes" />
            </div>
        </AppLayout>
    );
}
