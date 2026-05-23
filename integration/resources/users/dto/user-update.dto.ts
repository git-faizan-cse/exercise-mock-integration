export class SeatbaseUserUpdateDTO {
  name?: {
    givenName?: string;
    familyName?: string;
  };
  emails?: Array<{
    value: string;
    primary: boolean;
  }>;
  title?: string;
  department?: string;
}
