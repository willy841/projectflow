import { headers } from 'next/headers';
import { isAiTaskBoardOnlyVariant } from '@/lib/app-variant';

export async function isAiTaskBoardOnlyVariantFromRequest() {
  const requestHeaders = await headers();
  const host = requestHeaders.get('x-forwarded-host') || requestHeaders.get('host');

  return isAiTaskBoardOnlyVariant(host);
}
