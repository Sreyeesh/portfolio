type ButtonVariant = 'primary' | 'secondary'

const base =
  'inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2 font-medium transition-colors'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-teal-700 text-white hover:bg-teal-800',
  secondary: 'border border-gray-300 text-gray-900 hover:bg-gray-100',
}

/** Tailwind classes that make a link look like a button. */
export function buttonStyles(variant: ButtonVariant = 'primary'): string {
  return `${base} ${variants[variant]}`
}
