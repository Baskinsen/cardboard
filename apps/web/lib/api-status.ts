import 'server-only';
import { API_STATUS_TIMEOUT_MS } from '@/constants/landing.constants';
import { getEnv } from '@/lib/env';

export async function renderApiIsUp(): Promise<boolean> {
  try {
    const response = await fetch(`${getEnv().CARDBOARD_API_URL}/health`, {
      signal: AbortSignal.timeout(API_STATUS_TIMEOUT_MS),
      cache: 'no-store',
    });
    return response.ok;
  } catch {
    return false;
  }
}
