export interface User {
    id: string;
    name: string;
    email: string;
    email_verification: string | null,
    is_admin: boolean
}