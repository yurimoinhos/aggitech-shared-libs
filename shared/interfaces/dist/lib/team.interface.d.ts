export declare enum TeamRole {
    OWNER = "owner",
    ADMIN = "admin",
    MEMBER = "member"
}
export interface Team {
    id: string;
    name: string;
    description?: string;
    ownerId: string;
    members?: TeamMember[];
    createdAt: Date;
    updatedAt: Date;
}
export interface TeamMember {
    id: string;
    teamId: string;
    userId: string;
    role: TeamRole;
    joinedAt: Date;
    user?: {
        id: string;
        name: string;
        email: string;
        avatarUrl?: string;
    };
}
export interface CreateTeamDto {
    name: string;
    description?: string;
}
export interface UpdateTeamDto {
    name?: string;
    description?: string;
}
export interface AddTeamMemberDto {
    userId: string;
    role?: TeamRole;
}
export interface TeamStats {
    totalMembers: number;
    admins: number;
    members: number;
}
//# sourceMappingURL=team.interface.d.ts.map