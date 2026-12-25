import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSettings } from '../../settings'

type ChatResponse = {
  choices?: { message?: { content?: string | { text?: string }[] } }[]
  error?: { message?: string; type?: string; code?: string }
}

function endpointUrl(value: string) {
  const base = value.trim().replace(/\\/+$/, '')
  if (!/^https:\\/\\//i.test(base)) throw new Error('Endpoint must start with https://')
  return /\\/chat\\/completions$/i.test(base) ? base : `${base}/chat/completions`
}

function responseMessage(data: ChatResponse, status: number, raw: string) {
  if (data.error?.message) return `API ${status}: ${data.error.message}`
  if (data.error?.code) return `API ${status}: ${data.error.code}`
  return `API ${status}: ${raw.slice(0, 240) || 'The provider returned an empty error response.'}`
}

/** Optional, explicit BYOK analysis. The PGN is sent only after the player presses the button. */
export function AIReview({ pgn }: { pgn: string }) {
  const { t } = useTranslation()
  const { aiApiKey, aiBaseUrl, aiModel } = useSettings()
  const [result, setResult] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const analyze = async () => {
    if (!aiApiKey.trim() || busy) return
    if (!pgn.trim()) {
      setError('This game has no PGN to analyze. Export or import the game again.')
      return
    }
    if (!aiModel.trim()) {
      setError('Enter a model name in Settings.')
      return
    }

    setBusy(true)
    setError('')
    setResult('')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 60000)
    try {
      const url = endpointUrl(aiBaseUrl)
      const response = await fetch(url, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${aiApiKey.trim()}` },
        body: JSON.stringify({
          model: aiModel.trim(),
          temperature: 0.3,
          messages: [
            { role: 'system', content: 'You are a patient chess coach. Analyze the supplied completed chess game PGN. Explain the opening plan, the three most important turning points with move numbers, tactical or strategic mistakes, what each player did well, and 3 practical lessons. Be accurate, distinguish engine facts from your own assessment, and do not invent engine evaluations.' },
            { role: 'user', content: `Please analyze this completed game:\\n\\n${pgn.slice(0, 30000)}` },
          ],
        }),
      })

      const raw = await response.text()
      let data: ChatResponse
      try {
        data = JSON.parse(raw) as ChatResponse
      } catch {
        throw new Error(response.ok
          ? 'The AI provider returned invalid JSON. Check that the endpoint is an OpenAI-compatible Chat Completions URL.'
          : `API ${response.status}: ${raw.slice(0, 240) || response.statusText}`)
      }

      if (!response.ok) throw new Error(responseMessage(data, response.status, raw))
      const message = data.choices?.[0]?.message?.content
      const text = typeof message === 'string' ? message : Array.isArray(message) ? message.map((part) => part.text ?? '').join('\\n') : ''
      if (!text.trim()) throw new Error('The provider returned no assistant text. Check the selected model and endpoint.')
      setResult(text)
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause)
      if (cause instanceof DOMException && cause.name === 'AbortError') {
        setError('The request timed out after 60 seconds. Try again or use a faster model.')
      } else if (/failed to fetch|network request failed|load failed/i.test(message)) {
        setError('Network/CORS error: the app could not reach this AI endpoint. Check your connection and provider CORS support, or use an endpoint that allows requests from this app.')
      } else {
        setError(message)
      }
    } finally {
      window.clearTimeout(timeout)
      setBusy(false)
    }
  }

  return (
    <section className="mt-4 rounded-lg border border-line p-3" aria-live="polite">
      <h2 className="font-bold">{t('review.aiResult')}</h2>
      <p className="mt-1 text-xs text-fg-3">{t('review.aiDisclosure')}</p>
      {!aiApiKey.trim() && <p className="mt-2 text-sm text-fg-3">{t('review.aiNeedKey')}</p>}
      <button className="btn btn-primary mt-3 w-full" onClick={() => void analyze()} disabled={!aiApiKey.trim() || busy || !pgn.trim()}>
        {busy ? t('review.aiWorking') : t('review.aiButton')}
      </button>
      {!!error && <p className="mt-3 whitespace-pre-wrap text-sm text-danger" role="alert">{error}</p>}
      {result && <div className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>}
    </section>
  )
}
