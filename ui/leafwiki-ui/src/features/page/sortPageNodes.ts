import { NODE_KIND_SECTION, PageNode } from '@/lib/api/pages'

export type SortDirection = 'asc' | 'desc'
export type SectionGrouping = 'none' | 'sections-first' | 'sections-last'

type SortableNode = Pick<PageNode, 'kind' | 'title'>

export function sortPageNodeIds(
  ids: string[],
  nodes: ReadonlyMap<string, SortableNode>,
  direction: SortDirection,
  grouping: SectionGrouping,
): string[] {
  return [...ids].sort((a, b) => {
    const nodeA = nodes.get(a)
    const nodeB = nodes.get(b)

    if (grouping !== 'none' && nodeA?.kind !== nodeB?.kind) {
      const sectionFirst = grouping === 'sections-first'
      const aIsSection = nodeA?.kind === NODE_KIND_SECTION
      return aIsSection === sectionFirst ? -1 : 1
    }

    const titleA = nodeA?.title ?? ''
    const titleB = nodeB?.title ?? ''
    return direction === 'asc'
      ? titleA.localeCompare(titleB)
      : titleB.localeCompare(titleA)
  })
}
