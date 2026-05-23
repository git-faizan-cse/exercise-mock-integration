import { CountryCode, UnifiedAccountType, UnifiedUser, UserCreateDTO, UsersMapper, UserUpdateDTO } from "@seatbasehq/integration-kit";
import { SeatbaseUserCreateDTO } from "./dto/user-create.dto";
import { SeatbaseUserUpdateDTO } from "./dto/user-update.dto";
export declare class SeatbaseUsersMapper extends UsersMapper<SeatbaseUserCreateDTO, SeatbaseUserUpdateDTO> {
    toCreate(input: UserCreateDTO): SeatbaseUserCreateDTO;
    toUpdate(input: UserUpdateDTO): SeatbaseUserUpdateDTO;
    toUnified(raw: any): UnifiedUser;
    toUnifiedList(rawList: any[]): UnifiedUser[];
    toUnifiedCountry(raw: any): CountryCode;
    toVendorCountry(country: CountryCode): string;
    toUnifiedAccountType(raw: any): UnifiedAccountType;
    toVendorAccountType(accountType: UnifiedAccountType): string;
}
//# sourceMappingURL=users.mapper.d.ts.map