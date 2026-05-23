"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeatbaseIntegrationProvider = void 0;
const integration_kit_1 = require("@seatbasehq/integration-kit");
const users_adapter_1 = require("./resources/users/users.adapter");
class SeatbaseIntegrationProvider extends integration_kit_1.AbstractIntegrationProvider {
    ready;
    constructor(credentials, accountId, tenantId) {
        super(credentials, {
            provider: "seatbase",
            suite: "seatbase",
            accountId,
            tenantId,
        });
        this.ready = this.init().catch((error) => {
            throw new Error(`SeatbaseIntegrationProvider initialization failed: ${error?.message ?? String(error)}`);
        });
    }
    async init() {
        const client = await this.auth();
        const adapters = [new users_adapter_1.SeatbaseUsersAdapter(client)];
        Object.assign(this, ...adapters.map((a) => {
            const proto = Object.getPrototypeOf(a);
            return Object.fromEntries(Object.getOwnPropertyNames(proto)
                .filter((k) => k !== "constructor")
                .map((k) => [k, proto[k].bind(a)]));
        }));
    }
    async auth() {
        const creds = this.credentials;
        if (!creds || !creds.apiKey) {
            throw new Error("Missing API Key credentials");
        }
        return {
            baseUrl: "http://localhost:3001",
            token: creds.apiKey,
        };
    }
    async status() {
        try {
            await this.ready;
            const client = await this.auth(); // Use auth() to get the client details
            const response = await fetch(`${client.baseUrl}/users`, {
                headers: {
                    Authorization: `Bearer ${client.token}`,
                },
            });
            if (response.ok) {
                return { ok: true };
            }
            return { ok: false, error: `API returned status: ${response.status}` };
        }
        catch (error) {
            return { ok: false, error: error?.message ?? String(error) };
        }
    }
}
exports.SeatbaseIntegrationProvider = SeatbaseIntegrationProvider;
__decorate([
    (0, integration_kit_1.Action)("seatbase", "status"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SeatbaseIntegrationProvider.prototype, "status", null);
//# sourceMappingURL=index.js.map