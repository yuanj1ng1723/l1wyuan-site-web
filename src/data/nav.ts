import type { NavData } from '../types/nav'

// nav.json will be generated during build (from content repo)
import nav from '../generated/nav.json'

export const navData = nav as NavData

export function getCategoryById(categoryId: string) {
  return navData.categories.find((c) => c.id === categoryId)
}

export function findMdItemByPath(mdPath: string) {
  for (const cat of navData.categories) {
    for (const section of cat.sections) {
      for (const item of section.items) {
        if (item.type === 'md' && item.path === mdPath) return item
      }
    }
  }
  return undefined
}
