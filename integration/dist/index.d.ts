import { AbstractIntegrationProvider, IntegrationCredential, IntegrationStatus, NullableString } from "@seatbasehq/integration-kit";
export declare class SeatbaseIntegrationProvider extends AbstractIntegrationProvider {
    readonly ready: Promise<void>;
    constructor(credentials: IntegrationCredential, accountId?: NullableString, tenantId?: NullableString);
    protected init(): Promise<void>;
    protected auth(): Promise<{
        baseUrl: string;
        token: string;
    }>;
    status(): Promise<IntegrationStatus>;
}
//# sourceMappingURL=index.d.ts.map