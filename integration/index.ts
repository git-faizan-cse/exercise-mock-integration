import {
  AbstractIntegrationProvider,
  Action,
  ApiKeyCredential,
  IntegrationCredential,
  IntegrationStatus,
  NullableString,
} from "@seatbasehq/integration-kit";
import { SeatbaseUsersAdapter } from "./resources/users/users.adapter";

export class SeatbaseIntegrationProvider extends AbstractIntegrationProvider {
  public readonly ready: Promise<void>;

  constructor(
    credentials: IntegrationCredential,
    accountId?: NullableString,
    tenantId?: NullableString,
  ) {
    super(credentials, {
      provider: "seatbase",
      suite: "seatbase",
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

    Object.assign(
      this,
      ...adapters.map((a: any) => {
        const proto = Object.getPrototypeOf(a);
        return Object.fromEntries(
          Object.getOwnPropertyNames(proto)
            .filter((k) => k !== "constructor")
            .map((k) => [k, proto[k].bind(a)]),
        );
      }),
    );
  }

  protected async auth(): Promise<{ baseUrl: string; token: string }> {
    const creds = this.credentials as ApiKeyCredential;
    if (!creds || !creds.apiKey) {
      throw new Error("Missing API Key credentials");
    }
    return {
      baseUrl: "http://localhost:3001",
      token: creds.apiKey,
    };
  }

  @Action("seatbase", "status")
  async status(): Promise<IntegrationStatus> {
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
    } catch (error: any) {
      return { ok: false, error: error?.message ?? String(error) };
    }
  }
}
