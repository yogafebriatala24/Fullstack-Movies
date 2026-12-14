import { Head, Link } from '@inertiajs/react';
import UserForm from '@/components/UserForm';
import AppLayout from '@/layouts/AppLayout';
import type { User } from '@/types';

interface EditUserProps {
    editedUser: User;
}

export default function Edit({ editedUser }: EditUserProps) {
    return (
        <AppLayout>
            <Head title={`Edit ${editedUser.name}`} />

            <div className="mx-auto max-w-2xl space-y-6">
                <div>
                    <Link href="/users" className="text-xs font-medium text-zinc-400 transition hover:text-zinc-200">
                        ← Back to Users
                    </Link>
                    <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">Edit User</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Update role or profile for <span className="text-zinc-200">{editedUser.name}</span>.
                    </p>
                </div>

                <UserForm
                    user={editedUser}
                    action={`/users/${editedUser.id}`}
                    method="put"
                    submitLabel="Save Changes"
                />
            </div>
        </AppLayout>
    );
}
