import { describe, expect, it } from 'vitest'
import { contentCardStyleLabel, contentCardStyleOptions, normalizeContentCardStyle, type ContentCardStyle } from './contentCardStyle'

describe('content card style', () => {
  it('accepts list, grid and compact styles', () => {
    const styles: ContentCardStyle[] = ['list', 'grid', 'compact']

    expect(styles.map(normalizeContentCardStyle)).toEqual(['list', 'grid', 'compact'])
  })

  it('falls back to list for missing or invalid values', () => {
    expect(normalizeContentCardStyle('')).toBe('list')
    expect(normalizeContentCardStyle('cards')).toBe('list')
  })

  it('presents the persisted styles with their labels', () => {
    expect(contentCardStyleOptions).toEqual([
      { value: 'list', label: '列表' },
      { value: 'grid', label: '卡片' },
      { value: 'compact', label: '小卡片' },
    ])
    expect(contentCardStyleLabel('grid')).toBe('卡片')
    expect(contentCardStyleLabel('compact')).toBe('小卡片')
  })
})
