import { useInView } from '../../hooks/useInView'

/** Scroll-triggered entrance wrapper. */
export default function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  style,
  ...rest
}) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
