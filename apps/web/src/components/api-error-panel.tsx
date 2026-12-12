import { X } from 'lucide-react'
import { useTranslations } from 'use-intl'
import { StatusPanel } from '@/components/status-panel'
import { Button } from '@/components/ui/button'

// For a page's own query rejecting: the Connect API is down or answered an
// error. MediaMTX being unreachable is not this; the API reports that as data.
//
// Keyed on `failureCount`, not `isError`: with nothing cached, every refetch
// (the header polls streams.list) puts the query back to pending for the length
// of its retries, and an `isError` panel would blank out for all of them.
export function ApiErrorPanel({ query }: { query: { data: unknown; failureCount: number; refetch: () => unknown } }) {
  const t = useTranslations('Common')

  if (query.data !== undefined || query.failureCount === 0) return null

  return (
    <StatusPanel
      tone="error"
      icon={<X aria-hidden className="size-4" />}
      title={t('apiError.title')}
      description={t('apiError.description')}
      action={
        <Button size="sm" variant="outline" onClick={() => query.refetch()}>
          {t('retry')}
        </Button>
      }
    />
  )
}
