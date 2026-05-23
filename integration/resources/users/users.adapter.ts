import { UnifiedUser, UserCreateDTO, UserUpdateDTO, UsersAdapter } from '@seatbasehq/integration-kit';
import { SeatbaseUsersMapper } from './users.mapper';

export class SeatbaseUsersAdapter extends UsersAdapter {
  constructor(client: any) {
    super(client, new SeatbaseUsersMapper());
  }

  async getUsers(): Promise<UnifiedUser[] | null> {
    throw new Error('Not implemented');
  }

  async getUserById(userId: string): Promise<UnifiedUser | null> {
    throw new Error('Not implemented');
  }

  async getUserByEmail(email: string): Promise<UnifiedUser | null> {
    throw new Error('Not implemented');
  }

  async createUser(user: UserCreateDTO): Promise<UnifiedUser | null> {
    throw new Error('Not implemented');
  }

  async updateUserById(userId: string, user: UserUpdateDTO): Promise<UnifiedUser | null> {
    throw new Error('Not implemented');
  }

  async updateUserByEmail(email: string, user: UserUpdateDTO): Promise<UnifiedUser | null> {
    throw new Error('Not implemented');
  }

  async deleteUserById(userId: string): Promise<boolean> {
    throw new Error('Not implemented');
  }

  async deleteUserByEmail(email: string): Promise<boolean> {
    throw new Error('Not implemented');
  }
}
