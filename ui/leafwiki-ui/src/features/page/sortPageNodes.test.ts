import { NODE_KIND_PAGE, NODE_KIND_SECTION, PageNode } from '@/lib/api/pages'
import { describe, expect, it } from 'vitest'
import { sortPageNodeIds } from './sortPageNodes'

const nodes: ReadonlyMap<string, Pick<PageNode, 'kind' | 'title'>> = new Map([
  ['about', { kind: NODE_KIND_PAGE, title: 'About' }],
  ['development', { kind: NODE_KIND_SECTION, title: 'Development' }],
  ['home', { kind: NODE_KIND_PAGE, title: 'Home' }],
  ['guides', { kind: NODE_KIND_SECTION, title: 'Guides' }],
])

const ids = ['home', 'guides', 'about', 'development']

describe('sortPageNodeIds', () => {
  it('keeps the existing alphabetical sort when grouping is disabled', () => {
    expect(sortPageNodeIds(ids, nodes, 'asc', 'none')).toEqual([
      'about',
      'development',
      'guides',
      'home',
    ])
    expect(sortPageNodeIds(ids, nodes, 'desc', 'none')).toEqual([
      'home',
      'guides',
      'development',
      'about',
    ])
  })

  it('sorts sections before pages in either direction', () => {
    expect(sortPageNodeIds(ids, nodes, 'asc', 'sections-first')).toEqual([
      'development',
      'guides',
      'about',
      'home',
    ])
    expect(sortPageNodeIds(ids, nodes, 'desc', 'sections-first')).toEqual([
      'guides',
      'development',
      'home',
      'about',
    ])
  })

  it('sorts pages before sections in either direction', () => {
    expect(sortPageNodeIds(ids, nodes, 'asc', 'sections-last')).toEqual([
      'about',
      'home',
      'development',
      'guides',
    ])
    expect(sortPageNodeIds(ids, nodes, 'desc', 'sections-last')).toEqual([
      'home',
      'about',
      'guides',
      'development',
    ])
  })
})
