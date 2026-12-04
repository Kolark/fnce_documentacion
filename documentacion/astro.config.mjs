// Sitio de la Ayuda de Suélica (Starlight). Las páginas están en `src/content/docs/`; el menú se arma solo con sus carpetas.
// Las direcciones salen de `.env` (ver `.env.example`): SITE_URL es donde se publica la ayuda y PLATFORM_URL, la de «Volver».
// Cada sección es una carpeta de `src/content/docs/`, en el orden del menú de la plataforma. Una sección sale en el menú
// cuando su carpeta tiene al menos una página. «Volver a Suélica» va en la barra superior (src/components/VolverPlataforma.astro).
import { readdirSync } from 'node:fs'
import { defineConfig } from 'astro/config'
import { loadEnv } from 'vite'
import starlight from '@astrojs/starlight'

const env = { ...loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), ''), ...process.env }
const siteUrl = new URL(env.SITE_URL || 'http://localhost:4321')
const base = siteUrl.pathname.replace(/\/+$/, '') || '/'
const platformUrl = env.PLATFORM_URL || 'https://suelica.co'

const SECTIONS = [
  { label: 'Evaluación multicriterio', directory: 'multicriterio' },
  { label: 'Visor', directory: 'visor' },
  { label: 'Modelador', directory: 'modelador' },
  { label: 'Simulador eléctrico', directory: 'simulador' },
  { label: 'Proyectos y resultados', directory: 'proyectos' },
  { label: 'Curso y recursos', directory: 'recursos' },
  { label: 'Cuenta', directory: 'cuenta' },
]

function hasPages(directory) {
  const files = readdirSync(new URL(`./src/content/docs/${directory}`, import.meta.url), { recursive: true })
  return files.some((file) => /\.mdx?$/.test(file))
}

function prefixInternalLinks() {
  const walk = (node) => {
    const href = node.properties?.href
    if (node.tagName === 'a' && typeof href === 'string' && href.startsWith('/') && !href.startsWith('//') && base !== '/') {
      node.properties.href = base + href
    }
    node.children?.forEach(walk)
  }
  return (tree) => walk(tree)
}

export default defineConfig({
  site: siteUrl.origin,
  base,
  markdown: { rehypePlugins: [prefixInternalLinks] },
  vite: { define: { __PLATFORM_URL__: JSON.stringify(platformUrl) } },
  integrations: [
    starlight({
      title: 'Ayuda de Suélica',
      logo: { src: './src/assets/suelica_logo.svg' },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: { root: { label: 'Español', lang: 'es' } },
      customCss: ['./src/styles/suelica.css'],
      components: { SocialIcons: './src/components/VolverPlataforma.astro' },
      sidebar: [
        { label: 'Inicio', link: '/' },
        ...SECTIONS.filter((s) => hasPages(s.directory)).map((s) => ({ label: s.label, items: [{ autogenerate: { directory: s.directory } }] })),
      ],
    }),
  ],
})
