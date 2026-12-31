// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightSidebarTopics from 'starlight-sidebar-topics'

// The landing page (src/pages) is custom. Starlight serves the docs under /docs/: its pages live
// in src/content/docs/docs/. Two audiences, each a sidebar topic with its own sidebar:
// people who run kownip (/docs/) and people who work on it or use its API (/docs/dev/).
// Both the landing page and the docs wear kow's pinned tokens (src/styles/kow/PIN.md); the docs theme is
// src/styles/docs.css. Dark only, like kow.
export default defineConfig({
  site: 'https://kownip.com',
  server: { port: 5175 },
  redirects: { '/docs/watch/lounge/': '/docs/watch/watch-party/' },
  integrations: [
    starlight({
      title: 'kownip docs',
      logo: { src: './src/assets/brand/kownip-wordmark-nav.svg', alt: 'kownip', replacesTitle: true },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/kownip' }],
      customCss: [
        './src/styles/fonts.css',
        './src/styles/kow/kow.css',
        './src/styles/kow/schemes.css',
        './src/styles/docs.css',
      ],
      components: {
        Header: './src/components/docs/Header.astro',
        ThemeProvider: './src/components/docs/ThemeProvider.astro',
        ThemeSelect: './src/components/docs/ThemeSelect.astro',
        TableOfContents: './src/components/docs/TableOfContents.astro',
      },
      head: [{ tag: 'meta', attrs: { name: 'color-scheme', content: 'dark' } }],
      expressiveCode: {
        themes: ['github-dark-default'],
        styleOverrides: {
          borderRadius: '12px',
          borderColor: 'rgba(255, 255, 255, 0.12)',
          codeBackground: '#0d0d0d',
          codeFontFamily: 'ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace',
          uiFontFamily: 'Inter, system-ui, sans-serif',
          frames: {
            editorTabBarBackground: '#141414',
            editorActiveTabBackground: '#0d0d0d',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorActiveTabIndicatorBottomColor: '#9fd35c',
            terminalTitlebarBackground: '#141414',
            terminalBackground: '#0d0d0d',
            frameBoxShadowCssValue: 'none',
          },
        },
      },
      plugins: [
        starlightSidebarTopics([
          {
            label: 'User guide',
            link: '/docs/',
            icon: 'open-book',
            items: [
              { label: 'Overview', link: '/docs/' },
              { label: 'Get started', items: [{ autogenerate: { directory: 'docs/getting-started' } }] },
              { label: 'Watch', items: [{ autogenerate: { directory: 'docs/watch' } }] },
              { label: 'Run your server', items: [{ autogenerate: { directory: 'docs/server' } }] },
              { label: 'Reference', items: [{ autogenerate: { directory: 'docs/configuration' } }] },
              { label: 'Help', items: [{ autogenerate: { directory: 'docs/help' } }] },
            ],
          },
          {
            label: 'Developers',
            link: '/docs/dev/',
            icon: 'laptop',
            items: [
              { label: 'Overview', link: '/docs/dev/' },
              { label: 'Architecture', items: [{ autogenerate: { directory: 'docs/dev/architecture' } }] },
              { label: 'Contributing', items: [{ autogenerate: { directory: 'docs/dev/contributing' } }] },
              { label: 'API', items: [{ autogenerate: { directory: 'docs/dev/api' } }] },
            ],
          },
        ]),
      ],
    }),
  ],
})
