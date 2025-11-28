import type { User } from "./user.interface";
export interface LoginDto {
    email: string;
    password: string;
}
export interface RegisterDto {
    name: string;
    email: string;
    password: string;
}
export interface AuthResponse {
    accessToken: string;
    user: Pick<User, "id" | "email" | "name" | "role">;
}
export interface JwtPayload {
    sub: string;
    email: string;
    role: string;
    iat?: number;
    exp?: number;
}
//# sourceMappingURL=auth.interface.d.ts.map