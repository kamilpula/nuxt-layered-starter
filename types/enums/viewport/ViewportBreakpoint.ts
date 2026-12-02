// A const object instead of an `enum`, so Nuxt configs importing it load with Node's native type stripping.
export const ViewportBreakpoint = {
  'XS': 'xs',
  'SM': 'sm',
  'MD': 'md',
  'LG': 'lg',
  'XL': 'xl',
  '2XL': '2xl',
} as const

export type ViewportBreakpointValue = typeof ViewportBreakpoint[keyof typeof ViewportBreakpoint]
