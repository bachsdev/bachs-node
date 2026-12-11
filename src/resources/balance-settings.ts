import { Transport } from '../client.js';
import { decodeBalanceSettings } from '../v1-responses.js';
import type { ReadRequestOptions, WriteRequestOptions } from '../types.js';
import type { UpdateBalanceSettingsRequest } from '../v1-types.js';
export class BalanceSettings {
  constructor(private readonly transport: Transport) {}
  /** Payout schedules and low balance alerts. Needs a key with `balance:read`. */
  get(options: ReadRequestOptions = {}) { return this.transport.request('GET', '/v1/balance_settings', { options }, decodeBalanceSettings); }
  /** Change schedules and alerts by currency; a currency left out keeps its value. Needs `balance:write`. */
  update(input: UpdateBalanceSettingsRequest, options: WriteRequestOptions = {}) { return this.transport.request('POST', '/v1/balance_settings', { body: input, options }, decodeBalanceSettings); }
}
