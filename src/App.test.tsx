import { fireEvent, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { en } from './i18n/en'
import { es } from './i18n/es'
import { LANG_KEY } from './i18n/lang'
import { renderWithProviders } from './test/render'

function renderPage() {
  return renderWithProviders(<App />)
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-US')
  })
  afterEach(() => vi.restoreAllMocks())

  it('renders every section in English by default', () => {
    renderPage()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(en.hero.title)
    for (const title of [
      en.features.title,
      en.custom.title,
      en.openSource.title,
      en.pricing.title,
      en.quote.title,
      en.waitlist.title,
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument()
    }
    expect(document.documentElement.lang).toBe('en')
  })

  it('starts in Spanish when the browser asks for Spanish', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('es-GT')
    renderPage()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(es.hero.title)
  })

  it('switches language and remembers the choice', () => {
    renderPage()
    fireEvent.click(screen.getByRole('button', { name: 'Español' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(es.hero.title)
    expect(screen.getByRole('button', { name: 'Español' })).toHaveAttribute('aria-pressed', 'true')
    expect(localStorage.getItem(LANG_KEY)).toBe('es')
    expect(document.documentElement.lang).toBe('es')
    expect(document.title).toBe(es.meta.title)
  })

  it('a demo line updates the hero and the trace, and both chip groups agree', () => {
    renderPage()
    const line = en.demo[1]
    const hero = screen.getByRole('group', { name: en.hero.tryGroup })
    fireEvent.click(within(hero).getByRole('button', { name: line.you }))

    expect(screen.getAllByText(line.umi)).toHaveLength(2)
    expect(screen.getByRole('heading', { level: 3, name: line.didTitle })).toBeInTheDocument()
    const trace = screen.getByRole('group', { name: en.how.group })
    expect(within(trace).getByRole('button', { name: line.you })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })
})
