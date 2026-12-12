import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import type { ReadingAttemptOutcome } from '@bookorbit/types'
import { i18n } from '@/i18n'
import HistoryToolbar from '../components/HistoryToolbar.vue'

const COUNTS = { completed: 4, skimmed: 0, abandoned: 1 }

function outcomeButtons(outcomes: ReadingAttemptOutcome[], hideSkimmed: boolean) {
  const wrapper = mount(HistoryToolbar, {
    props: { outcomes, counts: COUNTS, sort: 'newest', view: 'list', bookTitle: null, search: '', hideSkimmed },
    global: { plugins: [i18n] },
  })
  return wrapper
    .get('[role="group"]')
    .findAll('button')
    .map((button) => button.text())
}

describe('HistoryToolbar', () => {
  it('hides the Skimmed toggle when asked to', () => {
    const labels = outcomeButtons(['completed'], true)

    expect(labels).toHaveLength(2)
    expect(labels.some((label) => label.includes('Skimmed'))).toBe(false)
  })

  it('shows the Skimmed toggle by default', () => {
    expect(outcomeButtons(['completed'], false)).toHaveLength(3)
  })

  it('shows the Skimmed toggle while it is turned on', () => {
    expect(outcomeButtons(['completed', 'skimmed'], true)).toHaveLength(3)
  })
})
