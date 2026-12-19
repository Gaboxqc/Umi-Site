import { act, fireEvent, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SLOW_MS } from '@/hooks/useSlow'
import { en } from '@/i18n/en'
import { es } from '@/i18n/es'
import { LANG_KEY } from '@/i18n/lang'
import { requestQuote } from '@/services/umi.service'
import { renderWithProviders } from '@/test/render'
import { Quote } from './Quote'

vi.mock('@/services/umi.service', () => ({ requestQuote: vi.fn() }))
const quoteMock = vi.mocked(requestQuote)

function fill(dict = en) {
  fireEvent.change(screen.getByLabelText(dict.quote.name), { target: { value: 'Ana' } })
  fireEvent.change(screen.getByLabelText(dict.quote.email), {
    target: { value: 'ana@example.com' },
  })
  fireEvent.change(screen.getByLabelText(dict.quote.description), {
    target: { value: 'A shy librarian' },
  })
  fireEvent.change(screen.getByLabelText(dict.quote.languages), {
    target: { value: 'Spanish and Japanese' },
  })
  fireEvent.click(screen.getByRole('button', { name: dict.quote.submit }))
}

describe('Quote', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-US')
    quoteMock.mockReset()
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('sends every field and the page language, then thanks you', async () => {
    quoteMock.mockResolvedValue()
    renderWithProviders(<Quote />)

    fill()

    expect(await screen.findByRole('status')).toHaveTextContent(en.quote.sent)
    expect(quoteMock.mock.calls[0][0]).toEqual({
      name: 'Ana',
      email: 'ana@example.com',
      description: 'A shy librarian',
      languages: 'Spanish and Japanese',
      lang: 'en',
      website: undefined,
    })
  })

  it('sends Spanish when the page is in Spanish', async () => {
    localStorage.setItem(LANG_KEY, 'es')
    quoteMock.mockResolvedValue()
    renderWithProviders(<Quote />)

    fill(es)

    expect(await screen.findByRole('status')).toHaveTextContent(es.quote.sent)
    expect(quoteMock.mock.calls[0][0]).toMatchObject({ lang: 'es' })
  })

  it('passes the honeypot along when a bot fills it in', async () => {
    quoteMock.mockResolvedValue()
    const { container } = renderWithProviders(<Quote />)

    fireEvent.change(container.querySelector('#quote-website')!, { target: { value: 'spam' } })
    fill()

    await waitFor(() => expect(quoteMock).toHaveBeenCalled())
    expect(quoteMock.mock.calls[0][0]).toMatchObject({ website: 'spam' })
  })

  it('says what went wrong and keeps what you typed', async () => {
    quoteMock.mockRejectedValue(new Error('Network Error'))
    renderWithProviders(<Quote />)

    fill()

    expect(await screen.findByText(en.quote.error)).toBeInTheDocument()
    expect(screen.getByLabelText(en.quote.description)).toHaveValue('A shy librarian')
    expect(screen.getByRole('button', { name: en.quote.submit })).toBeEnabled()
  })

  it('says the server is waking up when the answer is slow', async () => {
    vi.useFakeTimers()
    quoteMock.mockReturnValue(new Promise(() => {}))
    renderWithProviders(<Quote />)

    fill()
    await act(async () => {
      await vi.advanceTimersByTimeAsync(SLOW_MS)
    })

    expect(screen.getByRole('button', { name: en.quote.sending })).toBeDisabled()
    expect(screen.getByText(en.quote.slow)).toBeInTheDocument()
  })
})
