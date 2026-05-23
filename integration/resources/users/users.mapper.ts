import {
  CountryCode,
  UnifiedAccountType,
  UnifiedUser,
  UserCreateDTO,
  UsersMapper,
  UserUpdateDTO,
} from "@seatbasehq/integration-kit";
import { SeatbaseUserCreateDTO } from "./dto/user-create.dto";
import { SeatbaseUserUpdateDTO } from "./dto/user-update.dto";

export class SeatbaseUsersMapper extends UsersMapper<
  SeatbaseUserCreateDTO,
  SeatbaseUserUpdateDTO
> {
  toCreate(input: UserCreateDTO): SeatbaseUserCreateDTO {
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

  toUpdate(input: UserUpdateDTO): SeatbaseUserUpdateDTO {
    return {
      name: {
        givenName: input.firstName,
        familyName: input.lastName || "",
      },
    };
  }

  toUnified(raw: any): UnifiedUser {
    const primaryEmail =
      raw.emails?.find((e: any) => e.primary)?.value ||
      raw.emails?.[0]?.value ||
      "";
    const alternateEmails =
      raw.emails?.filter((e: any) => !e.primary).map((e: any) => e.value) ||
      null;

    return {
      id: raw.id,
      email: primaryEmail,
      alternateEmails:
        alternateEmails && alternateEmails.length > 0 ? alternateEmails : null,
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

  toUnifiedList(rawList: any[]): UnifiedUser[] {
    return rawList.map((user) => this.toUnified(user));
  }

  toUnifiedCountry(raw: any): CountryCode {
    return "US" as CountryCode;
  }

  toVendorCountry(country: CountryCode): string {
    return String(country);
  }

  toUnifiedAccountType(raw: any): UnifiedAccountType {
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

  toVendorAccountType(accountType: UnifiedAccountType): string {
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
