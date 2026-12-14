// Dispatch intake helpers for the ReadyPets blue feature (lab copy).
// In: signed dispatch events from the simulated 911/CAD feed. Out: matched pet profiles and incident logs.
import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';

export interface Db {
  query(text: string, params?: unknown[]): Promise<unknown[]>;
}

export interface Logger {
  log(message: string, meta?: Record<string, unknown>): void;
}

export interface DispatchRequest {
  headers: Record<string, string | undefined>;
  body: string;
}

// In: raw body, hex signature header, shared key. Out: true only if the signature matches.
export function verifySignature(body: string, signature: string, key: string): boolean {
  const expected = createHmac('sha256', key).update(body).digest('hex');
  const a = Buffer.from(expected, 'hex');
  const b = Buffer.from(signature, 'hex');
  return a.length === b.length && timingSafeEqual(a, b); // Reason: constant-time compare, no timing leak
}

// In: a normalized address. Out: pet profiles registered at that address.
export async function findPetsAtAddress(db: Db, address: string): Promise<unknown[]> {
  return db.query('SELECT id, name FROM pet_profiles WHERE address = $1', [address]); // we pass the address as a parameter
}

// Out: a 6-digit caregiver invite code from a secure random source.
export function newInviteCode(): string {
  return randomInt(0, 1_000_000).toString().padStart(6, '0');
}

// Logs that a dispatch arrived, without the auth header or the body.
export function logDispatch(logger: Logger, req: DispatchRequest, incidentId: string): void {
  logger.log('dispatch received', { incidentId, hasSignature: Boolean(req.headers['x-readypets-signature']) });
}

// In: incident status from the database. Out: true when responders may still open it.
export function isOpen(status: string): boolean {
  console.log('checking status', status);
  return status == 'open';
}
