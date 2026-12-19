// Utilitaires de sécurité (URLs, SVG, chaînes). L'échappement HTML n'est plus
// nécessaire pour le texte : React échappe automatiquement les valeurs JSX.

export function stripLineBreaks(value) {
  return String(value == null ? '' : value).replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ').trim()
}

export function stripControlChars(value) {
  return String(value == null ? '' : value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim()
}

export function sanitizeUrl(rawUrl) {
  const str = String(rawUrl == null ? '' : rawUrl).trim()
  if (!str) return ''
  if (str.startsWith('#')) {
    return /^#[a-zA-Z0-9_-]*$/.test(str) ? str : '#accueil'
  }
  try {
    const parsed = new URL(str, window.location.origin)
    if (['https:', 'http:', 'mailto:'].includes(parsed.protocol)) return parsed.href
    return ''
  } catch {
    return ''
  }
}

const ALLOWED_SVG_TAGS = new Set([
  'svg', 'g', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'path', 'text', 'defs', 'lineargradient', 'stop',
])
const ALLOWED_SVG_ATTRS = new Set([
  'viewbox', 'width', 'height', 'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray',
  'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'd', 'points', 'opacity', 'transform',
  'font-family', 'font-size', 'font-weight', 'text-anchor', 'id', 'offset', 'stop-color', 'stop-opacity', 'aria-hidden',
])

// Nettoie un SVG avant injection via dangerouslySetInnerHTML (liste blanche de balises/attributs).
export function sanitizeSvg(svgMarkup) {
  try {
    const doc = new DOMParser().parseFromString(String(svgMarkup || ''), 'image/svg+xml')
    const root = doc.documentElement
    if (!root || root.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) return ''

    const cleanNode = (node) => {
      if (!ALLOWED_SVG_TAGS.has(node.nodeName.toLowerCase())) {
        node.remove()
        return
      }
      Array.from(node.attributes).forEach((attr) => {
        const name = attr.name.toLowerCase()
        if (!ALLOWED_SVG_ATTRS.has(name) || name.startsWith('on') || /javascript:|data:/i.test(attr.value || '')) {
          node.removeAttribute(attr.name)
        }
      })
      Array.from(node.children).forEach(cleanNode)
    }
    cleanNode(root)
    return root.outerHTML
  } catch {
    return ''
  }
}

export function deepFreeze(obj) {
  if (obj && typeof obj === 'object' && !Object.isFrozen(obj)) {
    Object.freeze(obj)
    Object.keys(obj).forEach((key) => deepFreeze(obj[key]))
  }
  return obj
}
