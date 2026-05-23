import {
  AbstractIntegrationProvider,
  Action,
  ApiKeyCredential,
  IntegrationCredential,
  IntegrationStatus,
  NullableString,
} from '@seatbasehq/integration-kit';
import { SeatbaseUsersAdapter } from './resources/users/users.adapter';

export class SeatbaseIntegrationProvider extends AbstractIntegrationProvider {
  public readonly ready: Promise<void>;

  constructor(
    credentials: IntegrationCredential,
    accountId?: NullableString,
    tenantId?: NullableString,
  ) {
    super(credentials, {
      provider: 'seatbase',
      suite: 'seatbase',
      accountId,
      tenantId,
    });

    this.ready = this.init().catch((error: any) => {
      throw new Error(
        `SeatbaseIntegrationProvider initialization failed: ${error?.message ?? String(error)}`,
      );
    });
  }

  protected async init(): Promise<void> {
    const client = await this.auth();

    const adapters = [new SeatbaseUsersAdapter(client)];

    Object.assign(this, ...adapters.map((a: any) => {
      const proto = Object.getPrototypeOf(a);
      return Object.fromEntries(
        Object.getOwnPropertyNames(proto)
          .filter((k) => k !== 'constructor')
          .map((k) => [k, proto[k].bind(a)]),
      );
    }));
  }

  protected async auth(): Promise<{ baseUrl: string; token: string }> {
    const creds = this.credentials as ApiKeyCredential;
    throw new Error('Not implemented');
  }

  @Action('seatbase', 'status')
  async status(): Promise<IntegrationStatus> {
    throw new Error('Not implemented');
  }
}
