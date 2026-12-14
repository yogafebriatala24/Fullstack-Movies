import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import type { Role, User } from '@/types';

interface UserFormProps {
    user?: User;
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
}

export default function UserForm({ user, action, method, submitLabel }: UserFormProps) {
    const isEdit = method === 'put';
    const { data, setData, post, put, processing, errors } = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        role: (user?.role ?? 'viewer') as Role,
        password: '',
        password_confirmation: '',
    });

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        if (isEdit) {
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
                <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-zinc-200">
                        Full Name
                    </label>
                    <input
                        id="name"
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="e.g. Nadia Pratama"
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-zinc-200">
                        Email Address
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="user@example.com"
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
                </div>

                <div className="sm:col-span-2">
                    <span className="mb-2 block text-sm font-medium text-zinc-200">Role</span>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {(
                            [
                                {
                                    value: 'viewer',
                                    title: 'Viewer',
                                    description: 'Can browse and inspect movie catalog only.',
                                },
                                {
                                    value: 'admin',
                                    title: 'Admin',
                                    description: 'Full CRUD on movies and manage users & roles.',
                                },
                            ] as const
                        ).map((option) => {
                            const selected = data.role === option.value;
                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setData('role', option.value)}
                                    className={`cursor-pointer rounded-xl border p-4 text-left transition ${
                                        selected
                                            ? 'border-amber-500 bg-amber-500/10'
                                            : 'border-zinc-800 bg-zinc-950/70 hover:border-zinc-700'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-zinc-100">{option.title}</span>
                                        <span
                                            className={`h-2.5 w-2.5 rounded-full ${
                                                selected ? 'bg-amber-400' : 'bg-zinc-700'
                                            }`}
                                        />
                                    </div>
                                    <p className="mt-1 text-xs text-zinc-400">{option.description}</p>
                                </button>
                            );
                        })}
                    </div>
                    {errors.role && <p className="mt-1.5 text-xs text-rose-400">{errors.role}</p>}
                </div>

                <div>
                    <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-zinc-200">
                        Password{' '}
                        {isEdit && (
                            <span className="text-xs font-normal text-zinc-500">(leave blank to keep current)</span>
                        )}
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        placeholder={isEdit ? '••••••••' : 'Minimum 8 characters'}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                    />
                    {errors.password && <p className="mt-1.5 text-xs text-rose-400">{errors.password}</p>}
                </div>

                <div>
                    <label htmlFor="password_confirmation" className="mb-1.5 block text-sm font-medium text-zinc-200">
                        Confirm Password
                    </label>
                    <input
                        id="password_confirmation"
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                    />
                    {errors.password_confirmation && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.password_confirmation}</p>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-zinc-800 pt-5">
                <Link
                    href="/users"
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
