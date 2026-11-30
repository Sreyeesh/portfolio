type ButtonVariant = 'primary' | 'secondary' | 'inverse'

const base =
  'inline-flex min-h-12 items-center justify-center rounded-md px-6 py-2 font-semibold transition active:scale-[0.97]'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-paper hover:bg-key-dark',
  secondary: 'border-2 border-ink text-ink hover:bg-ink hover:text-paper',
  /** For use on dark (ink) backgrounds. */
  inverse: 'bg-paper text-ink hover:bg-line',
}

/** Tailwind classes that make a link look like a button. */
export function buttonStyles(variant: ButtonVariant = 'primary'): string {
  return `${base} ${variants[variant]}`
}
