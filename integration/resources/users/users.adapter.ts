import {
  UnifiedUser,
  UserCreateDTO,
  UserUpdateDTO,
  UsersAdapter,
} from "@seatbasehq/integration-kit";
import { SeatbaseUsersMapper } from "./users.mapper";

export class SeatbaseUsersAdapter extends UsersAdapter {
  constructor(client: any) {
    super(client, new SeatbaseUsersMapper());
  }

  async getUsers(): Promise<UnifiedUser[] | null> {
    const res = await fetch(`${this.client.baseUrl}/users`, {
      headers: { Authorization: `Bearer ${this.client.token}` },
    });
    if (!res.ok) throw new Error("Failed to fetch users");
    return this.mapper.toUnifiedList(await res.json());
  }

  async getUserById(userId: string): Promise<UnifiedUser | null> {
    const res = await fetch(`${this.client.baseUrl}/users/${userId}`, {
      headers: { Authorization: `Bearer ${this.client.token}` },
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Failed to fetch user");
    return this.mapper.toUnified(await res.json());
  }

  async getUserByEmail(email: string): Promise<UnifiedUser | null> {
    const users = await this.getUsers();
    if (!users) return null;
    return (
      users.find(
        (u) => u.email === email || u.alternateEmails?.includes(email),
      ) || null
    );
  }

  async createUser(user: UserCreateDTO): Promise<UnifiedUser | null> {
    const payload = this.mapper.toCreate(user);
    const res = await fetch(`${this.client.baseUrl}/users`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.client.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to create user");
    return this.mapper.toUnified(await res.json());
  }

  async updateUserById(
    userId: string,
    user: UserUpdateDTO,
  ): Promise<UnifiedUser | null> {
    const payload = this.mapper.toUpdate(user);
    const res = await fetch(`${this.client.baseUrl}/users/${userId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${this.client.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Failed to update user");
    return this.mapper.toUnified(await res.json());
  }

  async updateUserByEmail(
    email: string,
    user: UserUpdateDTO,
  ): Promise<UnifiedUser | null> {
    const existing = await this.getUserByEmail(email);
    if (!existing) return null;
    return this.updateUserById(existing.id, user);
  }

  async deleteUserById(userId: string): Promise<boolean> {
    const res = await fetch(`${this.client.baseUrl}/users/${userId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${this.client.token}` },
    });
    if (res.status === 404) return false;
    if (!res.ok) throw new Error("Failed to delete user");
    return true;
  }

  async deleteUserByEmail(email: string): Promise<boolean> {
    const existing = await this.getUserByEmail(email);
    if (!existing) return false;
    return this.deleteUserById(existing.id);
  }
}
