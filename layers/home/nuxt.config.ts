import localeResolver from '../../app/utils/locale/localeResolver.ts'

export default defineNuxtConfig({
  // Main config
  imports: {
    dirs: [
      'composables/**',
      'utils/**',
    ],
  },

  components: [
    { path: '#home/app/components', prefix: 'home', pattern: '**/*.vue' },
  ],

  // Modules

  i18n: localeResolver(import.meta.url),

  // Build
  future: {
    compatibilityVersion: 5,
  },

  compatibilityDate: '2026-12-02',
})
