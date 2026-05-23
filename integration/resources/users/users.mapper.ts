import { CountryCode, UnifiedAccountType, UnifiedUser, UserCreateDTO, UsersMapper, UserUpdateDTO } from '@seatbasehq/integration-kit';
import { SeatbaseUserCreateDTO } from './dto/user-create.dto';
import { SeatbaseUserUpdateDTO } from './dto/user-update.dto';

export class SeatbaseUsersMapper extends UsersMapper<SeatbaseUserCreateDTO, SeatbaseUserUpdateDTO> {
  toCreate(input: UserCreateDTO): SeatbaseUserCreateDTO {
    throw new Error('Not implemented');
  }

  toUpdate(input: UserUpdateDTO): SeatbaseUserUpdateDTO {
    throw new Error('Not implemented');
  }

  toUnified(raw: any): UnifiedUser {
    throw new Error('Not implemented');
  }

  toUnifiedList(rawList: any[]): UnifiedUser[] {
    return rawList.map((user) => this.toUnified(user));
  }

  toUnifiedCountry(raw: any): CountryCode {
    throw new Error('Not implemented');
  }

  toVendorCountry(country: CountryCode): string {
    throw new Error('Not implemented');
  }

  toUnifiedAccountType(raw: any): UnifiedAccountType {
    throw new Error('Not implemented');
  }

  toVendorAccountType(accountType: UnifiedAccountType): string {
    throw new Error('Not implemented');
  }
}
