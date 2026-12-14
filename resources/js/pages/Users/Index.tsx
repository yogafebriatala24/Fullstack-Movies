import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import type { SharedProps, User } from '@/types';

interface UsersIndexProps {
    users: User[];
}

export default function Index({ users }: UsersIndexProps) {
    const { auth } = usePage<SharedProps>().props;
    const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

    function handleDelete(id: number) {
        router.delete(`/users/${id}`, {
            onFinish: () => setConfirmDeleteId(null),
        });
    }

    return (
        <AppLayout>
            <Head title="Users & Roles" />

            <div className="space-y-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-amber-400">Access Control</p>
                        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">Users & Roles</h1>
                        <p className="mt-1 text-sm text-zinc-400">
                            Create accounts and assign either <strong className="text-zinc-200">admin</strong> or{' '}
                            <strong className="text-zinc-200">viewer</strong> access.
                        </p>
                    </div>

                    <Link
                        href="/users/create"
                        className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400"
                    >
                        + Create User
                    </Link>
                </div>

                <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="border-b border-zinc-800 bg-zinc-900/90 text-xs uppercase tracking-wider text-zinc-400">
                                <th className="px-5 py-3.5 font-medium">Name</th>
                                <th className="px-5 py-3.5 font-medium">Email</th>
                                <th className="px-5 py-3.5 font-medium">Role</th>
                                <th className="px-5 py-3.5 text-right font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80">
                            {users.map((user) => {
                                const isSelf = auth.user?.id === user.id;
                                const isAdmin = user.role === 'admin';

                                return (
                                    <tr key={user.id} className="transition hover:bg-zinc-900/90">
                                        <td className="px-5 py-4 font-medium text-zinc-100">
                                            <div className="flex items-center gap-2">
                                                <span>{user.name}</span>
                                                {isSelf && (
                                                    <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                                                        YOU
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 font-mono text-xs text-zinc-400">{user.email}</td>
                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider ${
                                                    isAdmin
                                                        ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                                                        : 'border-zinc-700 bg-zinc-800 text-zinc-300'
                                                }`}
                                            >
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                <Link
                                                    href={`/users/${user.id}/edit`}
                                                    className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
                                                >
                                                    Edit
                                                </Link>

                                                {!isSelf &&
                                                    (confirmDeleteId === user.id ? (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDelete(user.id)}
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
                                                        <button
                                                            type="button"
                                                            onClick={() => setConfirmDeleteId(user.id)}
                                                            className="cursor-pointer rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
                                                        >
                                                            Delete
                                                        </button>
                                                    ))}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
