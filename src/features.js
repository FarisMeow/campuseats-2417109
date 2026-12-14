export function updateRecentlyViewed(items, newItem) {
  const filtered = items.filter(
    (item) =>
      item.id !== newItem.id ||
      item.vendorId !== newItem.vendorId
  )

  return [newItem, ...filtered].slice(0, 5)
}