import { getBindings } from './cloudflare'

/** Fail before rendering if the Worker has no D1 binding. Queries verify schema access. */
export async function assertDb(): Promise<void> {
  const { D1 } = await getBindings()
  if (!D1 || typeof D1.prepare !== 'function') {
    throw new Error('[db-check] The D1 binding is unavailable. Check the selected Wrangler environment.')
  }
}
