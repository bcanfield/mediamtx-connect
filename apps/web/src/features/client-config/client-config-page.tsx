import { useQuery } from '@tanstack/react-query'
import { useTranslations } from 'use-intl'
import { ApiErrorPanel } from '@/components/api-error-panel'
import { PageLayout } from '@/components/page-layout'
import { orpc } from '@/orpc'
import { ClientConfigForm } from './client-config-form'

export function ClientConfigPage() {
  const t = useTranslations('Config')
  const appConfig = useQuery(orpc.config.app.get.queryOptions())
  return (
    <PageLayout width="narrow" header={t('appConfig.pageHeader')} subHeader={t('appConfig.pageSubHeader')}>
      <ApiErrorPanel query={appConfig} />
      {appConfig.data && <ClientConfigForm clientConfig={appConfig.data} />}
    </PageLayout>
  )
}
