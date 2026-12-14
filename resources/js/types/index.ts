export type Role = 'admin' | 'viewer';

export interface User {
    id: number;
    name: string;
    email: string;
    role: Role;
    created_at?: string;
    updated_at?: string;
}

export interface Movie {
    id: number;
    user_id: number;
    title: string;
    director: string;
    genre: string;
    release_year: number;
    duration_minutes: number;
    synopsis: string | null;
    created_at: string;
    updated_at: string;
    user?: User;
}

export interface SharedProps extends Record<string, unknown> {
    name: string;
    auth: {
        user: User | null;
    };
    status?: string | null;
}
