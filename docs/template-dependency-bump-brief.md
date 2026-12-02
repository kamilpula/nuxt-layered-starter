# Brief: bump a Nuxt template to Nuxt 4.6+ (dependency version management)

You are upgrading a general-purpose Nuxt repo template to **Nuxt 4.6 or newer**.
The reference for versions and conventions is the Nuxt monorepo (pnpm + Turborepo, apps plus shared Nuxt layers), whose `develop` branch is on Nuxt 4.6.4 as of 2026-12-02.
Only take the core stack from it: Nuxt, Vue, TypeScript, Vite, styling, UI libraries, testing, linting and tooling.
Do not copy project-specific dependencies such as zod, vee-validate, winston, chatwoot, Google Cloud logging, SEO modules or nuxt-api-shield.

## 1. Version management conventions

- **Exact pins everywhere.**
  Write `"nuxt": "4.6.4"`, never `^` or `~`.
- **One version per package across the workspace.**
  If `nuxt`, `vue`, `vite`, `typescript`, `vitest`, `vue-tsc`, `tailwindcss` or similar appear in several `package.json` files, they must be identical.
- **Lock the Vue family with root overrides** so transitive dependencies cannot pull a second copy:
  - `vue` and every `@vue/*` runtime and compiler package at the same version: `compiler-core`, `compiler-dom`, `compiler-sfc`, `compiler-ssr`, `reactivity`, `runtime-core`, `runtime-dom`, `server-renderer`, `shared`.
  - `vue-router`, `unhead` and `@unhead/vue` at the versions Nuxt resolves.
  - `@vitejs/plugin-vue` and `typescript`.
  - Never bump only the top-level `vue`; SSR can still load a different `@vue/reactivity`.
- **Bump in one step.**
  When Nuxt moves, raise all of the above together, run `pnpm install`, and commit the manifests and `pnpm-lock.yaml` in one commit, e.g. `build(deps): bump nuxt to 4.6.4`.
- **Toolchain pins:**
  - `"packageManager": "pnpm@10.25.0"` and `manage-package-manager-versions=true` in `.npmrc`.
  - `"engines": { "node": ">=v26.12.1" }`, matching the Docker / CI image `node:26.12.1-alpine`.
  - `.npmrc`: `auto-install-peers=true`.
- **pnpm 10 build-script allowlist** (`onlyBuiltDependencies`): `esbuild`, `@tailwindcss/oxide`, `@parcel/watcher`, `sharp`, `unrs-resolver`, `vue-demi`, `simple-git-hooks`.
- **`supportedArchitectures`:** os `win32`, `darwin`, `linuxmusl`, `current`; cpu `x64`, `arm64`.
  This keeps one lockfile working on Windows, macOS and Alpine Docker.
- **Patches** go through `patchedDependencies` pointing at `patches/*.patch`, only when an upstream fix is missing.
  Optional template candidate: a patch for `@nuxt/devtools` that allows RPC from a reverse-proxy origin (Origin and Host ports differ behind a local proxy); if used, pin `@nuxt/devtools` through overrides because the patch is version-bound.
- **`@nuxt/test-utils` setup:** every Nuxt app or layer has a `.nuxtrc` with `setups.@nuxt/test-utils="<version>"`; update it whenever `@nuxt/test-utils` changes.

## 2. Recommended improvements for the template

These are not done in the reference repo, but are better for a fresh template:

- Put all pnpm settings (`overrides`, `onlyBuiltDependencies`, `patchedDependencies`, `supportedArchitectures`) in `pnpm-workspace.yaml` instead of the root `package.json` `pnpm` field.
  Do not keep them in both places.
- Use **pnpm catalogs** (`catalog:` references, versions in `pnpm-workspace.yaml`) for shared packages like `nuxt`, `vue`, `vite`, `typescript`, `vue-tsc`, `vitest`, `tailwindcss`, `@nuxt/test-utils`.
  Then each version lives in one place, and `overrides` only holds transitive pins.

## 3. Core version matrix

Reference repo `develop` versions (known to work together):

| Area                       | Package                                                 | Version                |
| -------------------------- | ------------------------------------------------------- | ---------------------- |
| Runtime                    | node                                                    | 26.12.1                |
| Package manager / monorepo | pnpm / turbo                                            | 10.25.0 / 2.10.5       |
| Framework                  | nuxt                                                    | 4.6.4                  |
|                            | vue + all `@vue/*` (override)                           | 3.5.44 (see section 6) |
|                            | vue-router (override + direct)                          | 5.4.0                  |
|                            | unhead / @unhead/vue (override)                         | 3.4.3                  |
| Build                      | vite                                                    | 8.3.5                  |
|                            | @vitejs/plugin-vue (override)                           | 6.0.10                 |
| Types                      | typescript (override)                                   | 6.0.3                  |
|                            | vue-tsc                                                 | 3.3.7                  |
|                            | @types/node                                             | 26.1.2                 |
| Styling                    | tailwindcss / @tailwindcss/vite                         | 4.3.3                  |
|                            | tailwind-merge / clsx / class-variance-authority        | 3.6.0 / 2.1.1 / 0.7.1  |
| UI (shadcn-vue stack)      | reka-ui                                                 | 2.10.1                 |
|                            | vue-sonner / vaul-vue                                   | 2.0.9 / 0.4.1          |
|                            | @tanstack/vue-table / @tanstack/vue-virtual             | 8.21.3 / 3.13.33       |
|                            | @internationalized/date / @internationalized/number     | 3.12.2 / 3.6.7         |
| Nuxt modules               | @nuxt/icon / @nuxt/image / @nuxt/fonts                  | 2.3.1 / 2.0.0 / 0.14.0 |
|                            | @nuxtjs/color-mode                                      | 4.0.1                  |
|                            | @nuxtjs/i18n                                            | 10.5.0                 |
|                            | nuxt-viewport                                           | 2.4.0                  |
|                            | nuxt-layers-utils                                       | 0.3.1                  |
|                            | @nuxt/devtools (override)                               | 3.4.1                  |
| State / utils              | pinia / @pinia/nuxt / pinia-plugin-persistedstate       | 4.0.2 / 1.0.1 / 4.7.1  |
|                            | @vueuse/core / @vueuse/nuxt                             | 14.3.0                 |
|                            | ufo / ofetch / unstorage                                | 1.6.4 / 1.5.1 / 1.17.5 |
| Testing                    | vitest / @vitest/ui                                     | 4.1.10                 |
|                            | @nuxt/test-utils                                        | 4.1.0                  |
|                            | @vue/test-utils / happy-dom                             | 2.4.11 / 20.11.0       |
| Lint / hooks               | eslint / @antfu/eslint-config                           | 9.39.1 / 6.6.1         |
|                            | eslint-plugin-better-tailwindcss / eslint-plugin-format | 4.6.1 / 2.0.1          |
|                            | lint-staged / simple-git-hooks                          | 17.0.8 / 2.13.1        |

Newer upstream releases exist as of 2026-12-02: Nuxt **4.7.1** (depends on `vue ^3.5.46`) and Vue **3.5.46**.
Going to 4.7.1 is fine for a template, but check its release notes and re-align the Vue family overrides to whatever Nuxt resolves.

## 4. Nuxt config baseline for 4.6+

- `future: { compatibilityVersion: 5 }` in every app and layer.
- `compatibilityDate: '2024-08-19'` (or a current date for a fresh template).
- `typescript: { strict: true, typeCheck: true }`.
- `vue: { propsDestructure: true }`.
- `telemetry: false`.
- `experimental`: `asyncContext: true`, `cookieStore: true`, `buildCache: true`, `normalizeComponentNames: true`, `watcher: 'builder'` (reuse Vite's watcher).
- **Nuxt 4.6 widened `compatibilityVersion: 5`.**
  The reference repo keeps 4.5 behaviour with explicit opt-outs:

  ```ts
  export default defineNuxtConfig({
    experimental: {
      typedPages: false,
      routeTypedFetch: false,
      nitroAutoImports: true,
      navigateToEarlyReturn: false,
      extractSerializablePageMeta: false,
      inlineErrorRendering: false,
    },
  })
  ```

  For a fresh template, adopt the new defaults (no opt-outs) and only add an opt-out for a concrete breakage.
  Copy the block only when porting an existing codebase.

- `tsconfig.json` only extends `./.nuxt/tsconfig.json` (layers: `./.playground/.nuxt/tsconfig.json`), and `postinstall` runs `nuxt prepare`.

## 5. Known gotchas on the way to 4.6

- **Vite 8**
  - Browser / module field sniffing is gone: alias UMD-only `browser` entries to their ESM build (e.g. `cookiejs: 'cookiejs/dist/cookie.esm.js'`).
  - Do not add `sass` / `sass-embedded`; `sass-embedded` caused `spawn EBADF` on macOS. Use plain CSS, native nesting and Tailwind.
  - Add deps discovered at runtime to `vite.optimizeDeps.include` to avoid mid-dev reloads (e.g. `reka-ui`, `reka-ui/date`, `@tanstack/vue-table`, `tailwind-merge`, `clsx`, `class-variance-authority`).
  - If vee-validate is used, exclude it from `optimizeDeps` (`setupDevtoolsPlugin` export error).
- **Unhead v3**
  - Link objects need literal `rel` / `hreflang` types, not `string`.
  - Add `unhead` as a direct dependency if you import `unhead/types` under pnpm.
- **@nuxtjs/i18n:** use 10.5.0 or newer (`useLocaleHead` typing against Unhead v3).
- **@nuxt/image 2:** without provider defaults `useImage()` is typed `never`; add a `.d.ts` that augments `ProviderDefaults { provider: 'ipx' }`.
- **NuxtLink wrappers:** do not `defineProps<NuxtLinkProps>()` and `v-bind` everything; both `prefetch` and `noPrefetch` get set and Nuxt throws `NUXT_E4010`.
  Declare only `to` / `href` / `external` and let the rest fall through.
- **NuxtImg with `custom`:** bind HTML attrs (`alt`, `loading`, `class`) on the inner `<img>`, not on NuxtImg, to avoid fallthrough warnings.
- **h3 v2** comes in transitively: older modules calling `getRequestURL` can throw `Invalid URL` on relative Nitro paths.
- **Rspack builder:** do not switch; it does not work with the `@tailwindcss/vite` + `optimizeDeps` setup.

## 6. Vue version and the SSR memory leak

Only relevant if the template is used for SSR apps, especially with `experimental.asyncContext: true`.

- Vue **3.5.31** stopped component effect scopes after SSR render ([vuejs/core#14548](https://github.com/vuejs/core/pull/14548)).
- **3.5.32 reverted it** ([vuejs/core#14674](https://github.com/vuejs/core/pull/14674)), and **no 3.5.x release since, up to 3.5.46, restores it**.
- The reference repo saw a leak-class memory climb on Cloud Run with 3.5.35 and 3.5.40, including on Nuxt 4.5.0 with unctx v3 and no workaround patch.
- Nuxt 4.5+ fixed a separate leak (unctx v3, AsyncLocalStorage retaining `nuxtApp`); that alone did not fix the Vue scope class.
- Vue **3.6** keeps the SSR scope cleanup and fixes its own SSR computed leaks from **3.6.0-rc.15** ([vuejs/core#16013](https://github.com/vuejs/core/pull/16013), [vuejs/core#16114](https://github.com/vuejs/core/pull/16114)), but it is still RC (latest **3.6.0-rc.17**) and not officially supported by Nuxt 4.6 / 4.7.
- The reference repo's `develop` is on 3.5.44 **without a soak yet**; a GCP soak is pending (3.5.44 vs 3.5.31 control vs 3.6.0-rc.17).

What to do in the template:

- Use the Vue version Nuxt resolves (3.5.44+), pinned through overrides.
- Do not hard-code a 3.5.31 pin as a general rule, and do not override to a 3.6 RC.
- Add a short note in the template README that SSR apps under load should be soak-tested for memory, linking the issues above.

## 7. Upgrade procedure

1. Read the Nuxt release notes for every minor between the current version and the target.
2. Run `nuxi upgrade` (or bump `nuxt` manually), then re-align the Vue family, `vue-router`, `unhead`, `@vitejs/plugin-vue` and `typescript` overrides to what Nuxt resolves.
3. Bump the rest of the matrix to the versions above (or newer, checking peer ranges).
4. `pnpm install`, then `nuxt prepare` in every app and layer.
5. Typecheck (`vue-tsc` / `nuxt typecheck`), lint (`eslint`), tests (`vitest run`).
6. Smoke `pnpm dev` and `pnpm build && pnpm preview` on Windows and macOS; the console should be clean of Vue fallthrough warnings and Nuxt `NUXT_E*` errors.
7. Commit per step with conventional commits, e.g. `build(deps): bump nuxt to 4.6.4`, `build(nuxt): adopt compatibility version 5 defaults`.
