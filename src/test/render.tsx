import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { LangProvider } from '@/i18n/LangProvider'

// Renders with the same providers as main.tsx, and a fresh query client per test.
export function renderWithProviders(ui: ReactNode) {
  const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <LangProvider>{ui}</LangProvider>
    </QueryClientProvider>,
  )
}
