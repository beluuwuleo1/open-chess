import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSettings } from '../../settings'

/** Optional, explicit BYOK analysis. The PGN is sent only after the player presses the button. */
export function AIReview({ pgn }: { pgn: string }) {
  const { t } = useTranslation()
  const { aiApiKey, aiBaseUrl, aiModel } = useSettings()
  const [result, setResult] = useState('')
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)

  const analyze = async () => {
    if (!aiApiKey.trim() || busy) return
    setBusy(true)
    setError(false)
    setResult('')
    try {
      const base = aiBaseUrl.trim().replace(/\\/+$/, '')
      if (!/^https:\\/\\//i.test(base)) throw new Error('Invalid endpoint')
      const response = await fetch(`${base}/chat/completions`, {
        method: 'POST',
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
      if (!response.ok) throw new Error(`API error ${response.status}`)
      const data = await response.json() as { choices?: { message?: { content?: string | { text?: string }[] } }[] }
      const content = data.choices?.[0]?.message?.content
      const text = typeof content === 'string' ? content : Array.isArray(content) ? content.map((part) => part.text ?? '').join('\\n') : ''
      if (!text.trim()) throw new Error('Empty response')
      setResult(text)
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="mt-4 rounded-lg border border-line p-3" aria-live="polite">
      <h2 className="font-bold">{t('review.aiResult')}</h2>
      <p className="mt-1 text-xs text-fg-3">{t('review.aiDisclosure')}</p>
      {!aiApiKey.trim() && <p className="mt-2 text-sm text-fg-3">{t('review.aiNeedKey')}</p>}
      <button className="btn btn-primary mt-3 w-full" onClick={() => void analyze()} disabled={!aiApiKey.trim() || busy}>
        {busy ? t('review.aiWorking') : t('review.aiButton')}
      </button>
      {error && <p className="mt-3 text-sm text-danger" role="alert">{t('review.aiError')}</p>}
      {result && <div className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>}
    </section>
  )
}
