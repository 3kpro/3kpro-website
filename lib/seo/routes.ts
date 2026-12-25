/**
 * Identifies standalone product demos, private client previews, and internal
 * admin/lab routes that render their own isolated application shell rather
 * than the public 3K Pro Services company Header and Footer.
 */
export function isStandaloneAppRoute(pathname: string | null): boolean {
  if (!pathname) return false
  return (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname.startsWith('/sitepreview/') ||
    pathname === '/tv' ||
    pathname.startsWith('/tv/') ||
    pathname === '/preview' ||
    pathname.startsWith('/preview/') ||
    pathname === '/design-lab' ||
    pathname.startsWith('/design-lab/') ||
    pathname === '/cloud-ledger' ||
    pathname.startsWith('/cloud-ledger/') ||
    pathname === '/factory/incubator' ||
    pathname.startsWith('/factory/incubator/')
  )
}
