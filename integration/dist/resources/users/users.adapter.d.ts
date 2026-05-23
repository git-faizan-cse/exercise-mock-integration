import { UnifiedUser, UserCreateDTO, UserUpdateDTO, UsersAdapter } from "@seatbasehq/integration-kit";
export declare class SeatbaseUsersAdapter extends UsersAdapter {
    constructor(client: any);
    getUsers(): Promise<UnifiedUser[] | null>;
    getUserById(userId: string): Promise<UnifiedUser | null>;
    getUserByEmail(email: string): Promise<UnifiedUser | null>;
    createUser(user: UserCreateDTO): Promise<UnifiedUser | null>;
    updateUserById(userId: string, user: UserUpdateDTO): Promise<UnifiedUser | null>;
    updateUserByEmail(email: string, user: UserUpdateDTO): Promise<UnifiedUser | null>;
    deleteUserById(userId: string): Promise<boolean>;
    deleteUserByEmail(email: string): Promise<boolean>;
}
//# sourceMappingURL=users.adapter.d.ts.map