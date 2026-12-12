import { READ_STATUSES, type ReadStatus } from '@bookorbit/types'

// Fork choice: Skimmed is left out of pickers and filters to save space. Books that already have it
// keep it, so it still shows for them.
export const HIDDEN_READ_STATUSES: readonly ReadStatus[] = ['skimmed']

export function pickableReadStatuses(keep: readonly string[] = []): ReadStatus[] {
  return READ_STATUSES.filter((status) => !HIDDEN_READ_STATUSES.includes(status) || keep.includes(status))
}
