import i18n from '@/features/localization/i18n'
import { ThemeProvider } from '@/features/theme/ThemeProvider'
import { I18nextProvider } from 'react-i18next'

export function Providers({ children }) {
  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider>{children}</ThemeProvider>
    </I18nextProvider>
  )
}
