import { UserRole } from "../../../constants/role";
export type AuthToken = string | null;
export interface AuthError {
    code?: string;
    message?: string;
    response?: {
        data: string;
        status?: number;
    }
}

export interface User{
    id?: number;
    email: string;
    firstName: string;
    lastName: string;
    createdDate?: string
    role: string | UserRole;
    token?: string;
}