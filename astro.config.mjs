// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightSidebarTopics from 'starlight-sidebar-topics'

// The landing page (src/pages) is custom. Starlight serves the docs under /docs/: its pages live
// in src/content/docs/docs/. Two audiences, each a sidebar topic with its own sidebar:
// people who run kownip (/docs/) and people who work on it or use its API (/docs/dev/).
export default defineConfig({
  site: 'https://kownip.com',
  server: { port: 5175 },
  integrations: [
    starlight({
      title: 'kownip',
      plugins: [
        starlightSidebarTopics([
          {
            label: 'User guide',
            link: '/docs/',
            icon: 'open-book',
            items: [
              { label: 'Overview', link: '/docs/' },
              { label: 'Getting started', items: [{ autogenerate: { directory: 'docs/getting-started' } }] },
              { label: 'Guides', items: [{ autogenerate: { directory: 'docs/guides' } }] },
              { label: 'Configuration', items: [{ autogenerate: { directory: 'docs/configuration' } }] },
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
