import { useMemo } from 'react'
import { sanitizeSvg } from '../utils/security'

// Injecte une illustration SVG nettoyée. `display: contents` évite d'ajouter un niveau de mise en page.
export default function SvgMarkup({ markup }) {
  const clean = useMemo(() => sanitizeSvg(markup), [markup])
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: clean }} />
}
