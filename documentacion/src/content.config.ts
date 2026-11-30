// Las páginas de la ayuda están en `src/content/docs/` (carpeta estándar de Starlight); el menú se arma con sus carpetas.
import { defineCollection } from 'astro:content'
import { docsLoader } from '@astrojs/starlight/loaders'
import { docsSchema } from '@astrojs/starlight/schema'

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
}
