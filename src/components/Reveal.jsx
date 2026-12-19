import { useReveal } from '../hooks/useReveal'

// Enveloppe générique : applique l'animation d'apparition au défilement.
// `as` permet de choisir la balise (article, aside, div…) ou un composant (RouteLink).
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, visible] = useReveal()
  return (
    <Tag ref={ref} className={`${className} reveal${visible ? ' is-visible' : ''}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}
