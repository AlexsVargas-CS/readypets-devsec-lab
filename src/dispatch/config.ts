// Dispatch signing config. The key comes from the environment, never from source.
export function dispatchKey(): string {
  const key = process.env.READYPETS_DISPATCH_HMAC_KEY;
  if (!key) throw new Error('READYPETS_DISPATCH_HMAC_KEY is not set'); // fail closed
  return key;
}
