export type ContentCardStyle = 'list' | 'grid' | 'compact'

export const contentCardStyleOptions = [
  { value: 'list', label: '列表' },
  { value: 'grid', label: '卡片' },
  { value: 'compact', label: '小卡片' },
] as const

export function contentCardStyleLabel(value: ContentCardStyle): string {
  if (value === 'grid') return '卡片'
  if (value === 'compact') return '小卡片'
  return '列表'
}

export function normalizeContentCardStyle(value: string | null | undefined): ContentCardStyle {
  if (value === 'grid' || value === 'compact') return value
  return 'list'
}
