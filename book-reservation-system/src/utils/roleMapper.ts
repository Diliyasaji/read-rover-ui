import { UserRole } from "../constants/role";

export const mapRoleToEnum = (role: string | UserRole): UserRole => {
    if(typeof role !== 'string') return role;
    switch (role.toLowerCase()) {
        case "admin":
            return UserRole.Admin;
        case "superadmin":
            return UserRole.SuperAdmin;
        default:
            return UserRole.User;
    }
};
       