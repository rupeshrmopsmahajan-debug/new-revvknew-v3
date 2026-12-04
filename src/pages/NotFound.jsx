import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

export function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col items-center justify-center px-4 py-16 text-center text-sm sm:px-6 lg:px-8">
      <h1 className="text-8xl font-bold text-primary md:text-9xl">
        {t('notFound.code')}
      </h1>
      <div className="my-5 h-1 w-16 rounded bg-primary md:my-7" />
      <p className="text-2xl font-bold text-foreground md:text-3xl">
        {t('notFound.title')}
      </p>
      <p className="mt-4 max-w-md text-sm text-muted-foreground md:text-base">
        {t('notFound.body')}
      </p>
      <div className="mt-6 flex items-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90 active:scale-[0.98]"
        >
          {t('notFound.home')}
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground shadow-2xs transition-colors hover:bg-muted active:scale-[0.98]"
        >
          {t('notFound.back')}
        </Link>
      </div>
    </div>
  )
}
