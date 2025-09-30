export type AuthToken = string | null;
export interface AuthError {
    code?: string;
    message?: string;
    response?: {
        data: string;
        status?: number;
    }
}