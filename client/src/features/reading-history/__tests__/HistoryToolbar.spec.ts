import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import type { ReadingAttemptOutcome } from '@bookorbit/types'
import { i18n } from '@/i18n'
import HistoryToolbar from '../components/HistoryToolbar.vue'

function outcomeButtons(outcomes: ReadingAttemptOutcome[], counts: Record<ReadingAttemptOutcome, number> | null) {
  const wrapper = mount(HistoryToolbar, {
    props: { outcomes, counts, sort: 'newest', view: 'list', bookTitle: null, search: '' },
    global: { plugins: [i18n] },
  })
  return wrapper
    .get('[role="group"]')
    .findAll('button')
    .map((button) => button.text())
}

describe('HistoryToolbar', () => {
  it('hides the Skimmed toggle when there are no skimmed reads', () => {
    const labels = outcomeButtons(['completed'], { completed: 4, skimmed: 0, abandoned: 1 })

    expect(labels).toHaveLength(2)
    expect(labels.some((label) => label.includes('Skimmed'))).toBe(false)
  })

  it('shows the Skimmed toggle when some reads were skimmed', () => {
    expect(outcomeButtons(['completed'], { completed: 4, skimmed: 2, abandoned: 1 })).toHaveLength(3)
  })

  it('shows the Skimmed toggle while it is turned on', () => {
    expect(outcomeButtons(['completed', 'skimmed'], { completed: 4, skimmed: 0, abandoned: 1 })).toHaveLength(3)
  })

  it('shows the Skimmed toggle while the counts are unknown', () => {
    expect(outcomeButtons(['completed'], null)).toHaveLength(3)
  })
})
