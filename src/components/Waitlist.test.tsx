import { act, fireEvent, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SLOW_MS } from '@/hooks/useJoinWaitlist'
import { en } from '@/i18n/en'
import { es } from '@/i18n/es'
import { LANG_KEY } from '@/i18n/lang'
import { joinWaitlist } from '@/services/umi.service'
import { renderWithProviders } from '@/test/render'
import { Waitlist } from './Waitlist'

vi.mock('@/services/umi.service', () => ({ joinWaitlist: vi.fn() }))
const joinMock = vi.mocked(joinWaitlist)

function fillAndSubmit(email: string, submit = en.waitlist.submit) {
  fireEvent.change(screen.getByRole('textbox', { name: /email|correo/i }), {
    target: { value: email },
  })
  fireEvent.click(screen.getByRole('button', { name: submit }))
}

describe('Waitlist', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-US')
    joinMock.mockReset()
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('sends the address and the page language, then thanks you', async () => {
    joinMock.mockResolvedValue()
    renderWithProviders(<Waitlist />)

    fillAndSubmit('fan@example.com')

    expect(await screen.findByRole('status')).toHaveTextContent(en.waitlist.joined)
    expect(joinMock.mock.calls[0][0]).toEqual({
      email: 'fan@example.com',
      lang: 'en',
      website: undefined,
    })
  })

  it('sends Spanish when the page is in Spanish', async () => {
    localStorage.setItem(LANG_KEY, 'es')
    joinMock.mockResolvedValue()
    renderWithProviders(<Waitlist />)

    fillAndSubmit('fan@example.com', es.waitlist.submit)

    expect(await screen.findByRole('status')).toHaveTextContent(es.waitlist.joined)
    expect(joinMock.mock.calls[0][0]).toMatchObject({ lang: 'es' })
  })

  it('passes the honeypot along when a bot fills it in', async () => {
    joinMock.mockResolvedValue()
    const { container } = renderWithProviders(<Waitlist />)

    fireEvent.change(container.querySelector('#website')!, { target: { value: 'spam' } })
    fillAndSubmit('bot@example.com')

    await waitFor(() => expect(joinMock).toHaveBeenCalled())
    expect(joinMock.mock.calls[0][0]).toMatchObject({ website: 'spam' })
  })

  it('says what went wrong and keeps the form when the request fails', async () => {
    joinMock.mockRejectedValue(new Error('Network Error'))
    renderWithProviders(<Waitlist />)

    fillAndSubmit('fan@example.com')

    expect(await screen.findByText(en.waitlist.error)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: en.waitlist.submit })).toBeEnabled()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('says the server is waking up when the answer is slow', async () => {
    vi.useFakeTimers()
    joinMock.mockReturnValue(new Promise(() => {}))
    renderWithProviders(<Waitlist />)

    fillAndSubmit('fan@example.com')
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0)
    })
    expect(screen.getByRole('button', { name: en.waitlist.sending })).toBeDisabled()
    expect(screen.queryByText(en.waitlist.slow)).not.toBeInTheDocument()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(SLOW_MS)
    })
    expect(screen.getByText(en.waitlist.slow)).toBeInTheDocument()
  })
})
