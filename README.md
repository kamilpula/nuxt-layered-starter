# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## SSR memory

Vue 3.5.32 reverted the SSR effect scope cleanup from 3.5.31 ([vuejs/core#14548](https://github.com/vuejs/core/pull/14548), reverted in [vuejs/core#14674](https://github.com/vuejs/core/pull/14674)), and no later 3.5.x release restores it.
Vue 3.6 brings it back with SSR computed leak fixes ([vuejs/core#16013](https://github.com/vuejs/core/pull/16013), [vuejs/core#16114](https://github.com/vuejs/core/pull/16114)), but it is not supported by Nuxt 4 yet.
SSR apps built from this template should be soak-tested for memory under load before going to production.
