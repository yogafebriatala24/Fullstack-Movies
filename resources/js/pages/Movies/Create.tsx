import { Head, Link } from '@inertiajs/react';
import MovieForm from '@/components/MovieForm';
import AppLayout from '@/layouts/AppLayout';

export default function Create() {
    return (
        <AppLayout>
            <Head title="Add Movie" />

            <div className="mx-auto max-w-2xl space-y-6">
                <div>
                    <Link href="/movies" className="text-xs font-medium text-zinc-400 transition hover:text-zinc-200">
                        ← Back to Movies
                    </Link>
                    <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">Add New Movie</h1>
                    <p className="mt-1 text-sm text-zinc-400">Create a new film entry in the catalog.</p>
                </div>

                <MovieForm action="/movies" method="post" submitLabel="Create Movie" />
            </div>
        </AppLayout>
    );
}
