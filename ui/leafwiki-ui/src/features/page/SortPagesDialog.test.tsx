import { NODE_KIND_PAGE, NODE_KIND_SECTION, PageNode } from '@/lib/api/pages'
import { DIALOG_SORT_PAGES } from '@/lib/registries'
import { useDialogsStore } from '@/stores/dialogs'
import { useTreeStore } from '@/stores/tree'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { SortPagesDialog } from './SortPagesDialog'

const sortPagesMock = vi.hoisted(() => vi.fn())

vi.mock('@/lib/api/pages', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/api/pages')>()),
  sortPages: sortPagesMock,
}))

const child = (
  id: string,
  title: string,
  kind: PageNode['kind'],
): PageNode => ({
  id,
  title,
  kind,
  slug: id,
  path: `/${id}`,
  version: '1',
  children: null,
})

const parent: PageNode = {
  id: 'root',
  title: 'Root',
  kind: NODE_KIND_SECTION,
  slug: '',
  path: '/',
  version: '1',
  children: [
    child('home', 'Home', NODE_KIND_PAGE),
    child('guides', 'Guides', NODE_KIND_SECTION),
    child('about', 'About', NODE_KIND_PAGE),
    child('development', 'Development', NODE_KIND_SECTION),
  ],
}

const visibleTitles = () =>
  screen.getAllByTestId(/^sort-page-title-/).map((node) => node.textContent)

describe('SortPagesDialog', () => {
  beforeEach(() => {
    sortPagesMock.mockReset().mockResolvedValue(undefined)
    useDialogsStore.setState({
      dialogType: DIALOG_SORT_PAGES,
      dialogProps: null,
    })
    useTreeStore.setState({ reloadTree: vi.fn().mockResolvedValue(undefined) })
  })

  it('groups sections in the selected alphabetical direction and saves the order', async () => {
    render(<SortPagesDialog parent={parent} />)

    fireEvent.click(screen.getByTestId('sort-sections-first-button'))
    expect(visibleTitles()).toEqual(['Development', 'Guides', 'About', 'Home'])

    fireEvent.click(screen.getByTestId('sort-za-button'))
    expect(visibleTitles()).toEqual(['Guides', 'Development', 'Home', 'About'])

    fireEvent.click(screen.getByTestId('sort-pages-dialog-button-confirm'))

    await waitFor(() =>
      expect(sortPagesMock).toHaveBeenCalledWith('root', [
        'guides',
        'development',
        'home',
        'about',
      ]),
    )
  })
})
