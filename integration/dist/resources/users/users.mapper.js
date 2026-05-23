"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeatbaseUsersMapper = void 0;
const integration_kit_1 = require("@seatbasehq/integration-kit");
class SeatbaseUsersMapper extends integration_kit_1.UsersMapper {
    toCreate(input) {
        return {
            userName: input.email,
            name: {
                givenName: input.firstName,
                familyName: input.lastName || "",
            },
            emails: [
                { value: input.email, primary: true },
                ...(input.alternateEmails || []).map((email) => ({
                    value: email,
                    primary: false,
                })),
            ],
            password: input.password,
        };
    }
    toUpdate(input) {
        return {
            name: {
                givenName: input.firstName,
                familyName: input.lastName || "",
            },
        };
    }
    toUnified(raw) {
        const primaryEmail = raw.emails?.find((e) => e.primary)?.value ||
            raw.emails?.[0]?.value ||
            "";
        const alternateEmails = raw.emails?.filter((e) => !e.primary).map((e) => e.value) ||
            null;
        return {
            id: raw.id,
            email: primaryEmail,
            alternateEmails: alternateEmails && alternateEmails.length > 0 ? alternateEmails : null,
            firstName: raw.name?.givenName || null,
            lastName: raw.name?.familyName || null,
            country: null,
            profile: {
                orgTitle: raw.title || null,
                orgDepartment: raw.department || null,
                avatarUrl: null,
                urls: null,
                orgOfficeLocation: null,
            },
            isAdmin: null,
            twoFactorEnabled: null,
            lastSignInAt: null,
            lastActivityAt: null,
            createdAt: raw.meta?.created || null,
            timezone: null,
            accountType: this.toUnifiedAccountType(raw.userType),
            rawObject: raw, // Mandatory mapping
        };
    }
    toUnifiedList(rawList) {
        return rawList.map((user) => this.toUnified(user));
    }
    toUnifiedCountry(raw) {
        return "US";
    }
    toVendorCountry(country) {
        return String(country);
    }
    toUnifiedAccountType(raw) {
        switch (raw) {
            case "Member":
                return "user";
            case "Guest":
                return "guest";
            case "ServiceAccount":
                return "service";
            default:
                return "unknown";
        }
    }
    toVendorAccountType(accountType) {
        switch (accountType) {
            case "user":
                return "Member";
            case "guest":
                return "Guest";
            case "service":
                return "ServiceAccount";
            default:
                return "Member";
        }
    }
}
exports.SeatbaseUsersMapper = SeatbaseUsersMapper;
//# sourceMappingURL=users.mapper.js.map