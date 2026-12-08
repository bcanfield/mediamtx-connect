import { useMutation, useQuery } from '@tanstack/react-query'
import { useTranslations } from 'use-intl'
import { ApiErrorPanel } from '@/components/api-error-panel'
import { PageLayout } from '@/components/page-layout'
import { orpc } from '@/orpc'
import { MediaMTXConfigForm } from './mediamtx-config-form'
import { PATH_DEFAULTS_SCOPE } from './sections'

export function PathDefaultsPage() {
  const t = useTranslations('Config')
  const pathDefaults = useQuery(orpc.config.mediamtx.getPathDefaults.queryOptions())
  const updatePathDefaults = useMutation(orpc.config.mediamtx.updatePathDefaults.mutationOptions())

  return (
    <PageLayout width="wide" header={t('pathDefaults.pageHeader')} subHeader={t('pathDefaults.pageSubHeader')}>
      <ApiErrorPanel query={pathDefaults} />
      {pathDefaults.isSuccess &&
        (pathDefaults.data ? (
          <MediaMTXConfigForm
            scope={PATH_DEFAULTS_SCOPE}
            conf={pathDefaults.data}
            onSave={(_values, changed) => updatePathDefaults.mutateAsync(changed)}
          />
        ) : (
          <div className="text-control text-muted-foreground">{t('invalidConfig')}</div>
        ))}
    </PageLayout>
  )
}
