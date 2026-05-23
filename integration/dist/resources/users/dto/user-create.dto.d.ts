export declare class SeatbaseUserCreateDTO {
    userName: string;
    name: {
        givenName: string;
        familyName: string;
    };
    emails: Array<{
        value: string;
        primary: boolean;
    }>;
    password?: string;
    title?: string;
    department?: string;
}
//# sourceMappingURL=user-create.dto.d.ts.map