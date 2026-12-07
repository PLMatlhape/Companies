import type { ReactNode } from 'react'

const BRAND_RE = /luxx/gi
const BRAND_WORD = '𝓛𝓾𝔁𝔁'

export function brandize(text: string): ReactNode {
  const matches = text.match(BRAND_RE)
  if (!matches) return text

  const parts = text.split(BRAND_RE)
  return parts.flatMap((part, i) => {
    if (i === parts.length - 1) return [part]
    return [part, <span key={`brand-${i}`} className="brand-word">{BRAND_WORD}</span>]
  })
}
