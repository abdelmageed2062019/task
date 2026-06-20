import type { MouseEventHandler, ReactNode } from 'react'

interface LinkProps {
  children: ReactNode
  className?: string
  href?: string
  onClick?: MouseEventHandler<HTMLButtonElement>
  target?: string
  rel?: string
  ariaLabel?: string
}

export default function Link({ children, className = '', ...props }: LinkProps) {
  const sharedClassName = `text-xs font-semibold text-indigo-600 underline-offset-4 transition hover:text-indigo-500 hover:underline ${className}`

  if (props.href) {
    return (
      <a
        className={sharedClassName}
        href={props.href}
        target={props.target}
        rel={props.rel}
        aria-label={props.ariaLabel}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={sharedClassName}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
    >
      {children}
    </button>
  )
}
