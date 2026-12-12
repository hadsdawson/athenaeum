import { describe, expect, it } from 'vitest'
import { READ_STATUSES } from '@bookorbit/types'
import { pickableReadStatuses } from './read-status-options'

describe('pickableReadStatuses', () => {
  it('leaves Skimmed out and keeps the order of the rest', () => {
    expect(pickableReadStatuses()).toEqual(READ_STATUSES.filter((status) => status !== 'skimmed'))
  })

  it('keeps Skimmed when a book or filter already uses it', () => {
    expect(pickableReadStatuses(['skimmed'])).toEqual([...READ_STATUSES])
  })

  it('ignores kept values that are not hidden', () => {
    expect(pickableReadStatuses(['read'])).not.toContain('skimmed')
  })
})
