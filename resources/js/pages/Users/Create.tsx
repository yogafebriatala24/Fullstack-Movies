import { Head, Link } from '@inertiajs/react';
import UserForm from '@/components/UserForm';
import AppLayout from '@/layouts/AppLayout';

export default function Create() {
    return (
        <AppLayout>
            <Head title="Create User" />

            <div className="mx-auto max-w-2xl space-y-6">
                <div>
                    <Link href="/users" className="text-xs font-medium text-zinc-400 transition hover:text-zinc-200">
                        ← Back to Users
                    </Link>
                    <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">Create User</h1>
                    <p className="mt-1 text-sm text-zinc-400">Add a new user account and choose their role.</p>
                </div>

                <UserForm action="/users" method="post" submitLabel="Create User" />
            </div>
        </AppLayout>
    );
}
