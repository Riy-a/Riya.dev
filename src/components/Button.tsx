interface ButtonProps {
  href: string
  children: React.ReactNode
  secondary?: boolean
  download?: string
}

export function Button({ href, children, secondary = false, download }: ButtonProps) {
  return (
    <a className={`button${secondary ? ' secondary' : ''}`} href={href} download={download}>
      {children}
    </a>
  )
}
