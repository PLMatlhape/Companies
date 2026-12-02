import { useState, type CSSProperties } from 'react'
import type { Photo } from '../data'

interface Props {
  photo: Photo
  sizes?: string
  /** Above-the-fold images load eagerly and with high priority. */
  priority?: boolean
  /** CSS object-position, e.g. '30% 50%'. */
  focus?: string
  className?: string
}

/** Responsive, lazy image that fades in once decoded (no layout shift). */
export default function Picture({
  photo,
  sizes = '100vw',
  priority = false,
  focus,
  className = '',
}: Props) {
  const [loaded, setLoaded] = useState(false)
  const style: CSSProperties | undefined = focus ? { objectPosition: focus } : undefined
  const srcSet =
    photo.sm === photo.lg ? undefined : `${photo.sm} ${photo.smW}w, ${photo.lg} ${photo.lgW}w`

  return (
    <img
      src={photo.lg}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={photo.w}
      height={photo.h}
      alt={photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={`pic${loaded ? ' is-loaded' : ''} ${className}`.trim()}
      style={style}
      onLoad={() => setLoaded(true)}
      ref={(el) => {
        // Cached images can finish before React attaches onLoad.
        if (el?.complete && !loaded) setLoaded(true)
      }}
    />
  )
}
