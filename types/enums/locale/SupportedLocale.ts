// A const object instead of an `enum`, so Nuxt configs importing it load with Node's native type stripping.
export const SupportedLocale = {
  EN: 'en',
} as const

export type SupportedLocaleCode = typeof SupportedLocale[keyof typeof SupportedLocale]
