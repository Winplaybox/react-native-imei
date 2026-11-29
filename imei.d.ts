/** Resolves with one IMEI per SIM slot. Rejects on iOS, without READ_PHONE_STATE, and on Android 10+. */
export function getImei(): Promise<string[]>;

declare const IMEI: { getImei: typeof getImei };
export default IMEI;
