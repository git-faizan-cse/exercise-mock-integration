"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeatbaseUsersAdapter = void 0;
const integration_kit_1 = require("@seatbasehq/integration-kit");
const users_mapper_1 = require("./users.mapper");
class SeatbaseUsersAdapter extends integration_kit_1.UsersAdapter {
    constructor(client) {
        super(client, new users_mapper_1.SeatbaseUsersMapper());
    }
    async getUsers() {
        const res = await fetch(`${this.client.baseUrl}/users`, {
            headers: { Authorization: `Bearer ${this.client.token}` },
        });
        if (!res.ok)
            throw new Error("Failed to fetch users");
        return this.mapper.toUnifiedList(await res.json());
    }
    async getUserById(userId) {
        const res = await fetch(`${this.client.baseUrl}/users/${userId}`, {
            headers: { Authorization: `Bearer ${this.client.token}` },
        });
        if (res.status === 404)
            return null;
        if (!res.ok)
            throw new Error("Failed to fetch user");
        return this.mapper.toUnified(await res.json());
    }
    async getUserByEmail(email) {
        const users = await this.getUsers();
        if (!users)
            return null;
        return (users.find((u) => u.email === email || u.alternateEmails?.includes(email)) || null);
    }
    async createUser(user) {
        const payload = this.mapper.toCreate(user);
        const res = await fetch(`${this.client.baseUrl}/users`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${this.client.token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });
        if (!res.ok)
            throw new Error("Failed to create user");
        return this.mapper.toUnified(await res.json());
    }
    async updateUserById(userId, user) {
        const payload = this.mapper.toUpdate(user);
        const res = await fetch(`${this.client.baseUrl}/users/${userId}`, {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${this.client.token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });
        if (res.status === 404)
            return null;
        if (!res.ok)
            throw new Error("Failed to update user");
        return this.mapper.toUnified(await res.json());
    }
    async updateUserByEmail(email, user) {
        const existing = await this.getUserByEmail(email);
        if (!existing)
            return null;
        return this.updateUserById(existing.id, user);
    }
    async deleteUserById(userId) {
        const res = await fetch(`${this.client.baseUrl}/users/${userId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${this.client.token}` },
        });
        if (res.status === 404)
            return false;
        if (!res.ok)
            throw new Error("Failed to delete user");
        return true;
    }
    async deleteUserByEmail(email) {
        const existing = await this.getUserByEmail(email);
        if (!existing)
            return false;
        return this.deleteUserById(existing.id);
    }
}
exports.SeatbaseUsersAdapter = SeatbaseUsersAdapter;
//# sourceMappingURL=users.adapter.js.map