import { describe, it, expect } from 'vitest'
import { updateRecentlyViewed } from '../features.js'

const nasiLemak = {
  id: '1',
  name: 'Nasi Lemak Ayam'
}

const nasiGoreng = {
  id: '2',
  name: 'Nasi Goreng Kampung'
}

const meeGoreng = {
  id: '3',
  name: 'Mee Goreng Mamak'
}

describe('Recently Viewed Items', () => {

  // Test 1 - Newest item appears first
  it('places the newest viewed item first', () => {
    const items = [nasiLemak, nasiGoreng]

    const result = updateRecentlyViewed(
      items,
      meeGoreng
    )

    expect(result).toEqual([
      meeGoreng,
      nasiLemak,
      nasiGoreng
    ])
  })

  // Test 2 - Prevent duplicate items
  it('removes duplicate recently viewed items', () => {
    const items = [
      nasiLemak,
      nasiGoreng,
      meeGoreng
    ]

    const result = updateRecentlyViewed(
      items,
      nasiGoreng
    )

    expect(result).toEqual([
      nasiGoreng,
      nasiLemak,
      meeGoreng
    ])

    expect(result).toHaveLength(3)
  })

  // Test 3 - Maximum five items
  it('keeps only the five most recent items', () => {
    const items = [
      { id: '1', name: 'Food 1' },
      { id: '2', name: 'Food 2' },
      { id: '3', name: 'Food 3' },
      { id: '4', name: 'Food 4' },
      { id: '5', name: 'Food 5' }
    ]

    const newItem = {
      id: '6',
      name: 'Food 6'
    }

    const result = updateRecentlyViewed(
      items,
      newItem
    )

    expect(result).toHaveLength(5)

    expect(result[0]).toEqual(newItem)

    expect(result.map((item) => item.id))
      .not.toContain('5')
  })

})