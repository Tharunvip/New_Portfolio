import { ArrowUpRight } from 'lucide-react'

/**
 * Reusable action element. Renders an <a>, <button> or any supplied tag.
 */
export default function ActionButton({
  as,
  href,
  children,
  icon: Icon = ArrowUpRight,
  variant = 'primary',
  size = 'md',
  className = '',
  external = false,
  ...rest
}) {
  const Tag = as || (href ? 'a' : 'button')
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <Tag
      href={href}
      type={Tag === 'button' ? 'button' : undefined}
      className={`action-btn action-btn--${variant} action-btn--${size} ${className}`.trim()}
      {...externalProps}
      {...rest}
    >
      <span className="action-btn__label">{children}</span>
      {Icon && <Icon className="action-btn__icon" aria-hidden="true" size={size === 'sm' ? 14 : 16} strokeWidth={2} />}
    </Tag>
  )
}
