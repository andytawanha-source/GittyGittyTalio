/** Builds a resized, auto-format (WebP/AVIF) Sanity CDN URL. */
export function sanityImg(url: string, width: number, quality = 80) {
  const base = url.split('?')[0]
  return `${base}?w=${width}&q=${quality}&auto=format&fit=max`
}

/** srcSet string for responsive Sanity images. */
export function sanitySrcSet(url: string, widths: number[]) {
  return widths.map((w) => `${sanityImg(url, w)} ${w}w`).join(', ')
}
