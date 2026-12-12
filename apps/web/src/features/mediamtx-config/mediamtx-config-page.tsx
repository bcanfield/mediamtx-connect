import { MEDIAMTX_MIN_VERSION } from '@connect/contract'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useFormatter, useTranslations } from 'use-intl'
import { ApiErrorPanel } from '@/components/api-error-panel'
import { PageLayout } from '@/components/page-layout'
import { StatusPanel } from '@/components/status-panel'
import { orpc } from '@/orpc'
import { MediaMTXConfigForm } from './mediamtx-config-form'
import { globalScope } from './sections'

export function MediaMTXConfigPage({ section }: { section?: string }) {
  const t = useTranslations('Config')
  const format = useFormatter()
  const tForms = useTranslations('Forms.errors')
  const scope = useMemo(
    () => globalScope({ required: tForms('required'), mustBePositive: tForms('mustBePositive') }),
    [tForms],
  )
  const globalConf = useQuery(orpc.config.mediamtx.getGlobal.queryOptions())
  const info = useQuery({ ...orpc.mediamtx.info.queryOptions(), staleTime: 60_000 })
  const updateGlobalConfig = useMutation(orpc.config.mediamtx.updateGlobal.mutationOptions())

  // Gated on the config read, not just the info query: that one is cached for
  // a minute, so it can still hold the version of a server that has since gone.
  const version = globalConf.data ? info.data?.version : null
  const started = info.data?.started

  return (
    <PageLayout width="wide" header={t('mediamtxConfig.pageHeader')} subHeader={t('mediamtxConfig.pageSubHeader')}>
      {version && (
        <p className="mb-4 font-mono text-meta text-muted-foreground">
          {started
            ? t('mediamtxConfig.versionSince', {
                version,
                started: format.dateTime(started, { dateStyle: 'medium', timeStyle: 'short' }),
              })
            : t('mediamtxConfig.version', { version })}
        </p>
      )}
      {/* Non-blocking: the form below still loads and saves what this server serves. */}
      {version && info.data?.belowMinimum && (
        <StatusPanel
          tone="warning"
          layout="banner"
          className="mb-6"
          title={t('mediamtxConfig.tooOldTitle', { version, minimum: `v${MEDIAMTX_MIN_VERSION}` })}
          description={t('mediamtxConfig.tooOldBody')}
        />
      )}
      <ApiErrorPanel query={globalConf} />
      {globalConf.isSuccess &&
        (globalConf.data ? (
          <MediaMTXConfigForm
            scope={scope}
            conf={globalConf.data}
            initialSection={section}
            onSave={(_values, changed) => updateGlobalConfig.mutateAsync(changed)}
          />
        ) : (
          <div className="text-control text-muted-foreground">{t('invalidConfig')}</div>
        ))}
    </PageLayout>
  )
}
