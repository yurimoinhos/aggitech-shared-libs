export declare enum UserRole {
    ADMIN = "admin",
    MANAGER = "manager",
    MEMBER = "member"
}
export interface User {
    id: string;
    name: string;
    email: string;
    password?: string;
    role: UserRole;
    phone?: string;
    avatarUrl?: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateUserDto {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
}
export interface UpdateUserDto {
    name?: string;
    email?: string;
    password?: string;
    role?: UserRole;
    phone?: string;
    avatarUrl?: string;
}
export interface UserProfile extends Omit<User, "password"> {
}
//# sourceMappingURL=user.interface.d.ts.map