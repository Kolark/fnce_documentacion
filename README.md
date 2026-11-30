# Documentación FNCE

- `documentacion/`: sitio **Ayuda de Suélica** (hecho con [Starlight](https://starlight.astro.build/es/)). Sus páginas
  están en `documentacion/src/content/docs/`.
- `db/`: modelo de la base de datos (no se publica).

> **La Ayuda es pública.** Escribe solo lo que necesita quien usa la plataforma: qué significa cada cosa y cómo se usa.
> No pongas arquitectura, código, servidores, contraseñas ni datos personales, tampoco en los comentarios `<!-- -->`.

## Secciones

Cada carpeta de `documentacion/src/content/docs/` es una sección de la ayuda, en el orden del menú de la plataforma.
Una sección sale en el menú en cuanto su carpeta tiene su primera página.

| Carpeta | Sección | Qué va ahí |
|---|---|---|
| `multicriterio/` | Evaluación multicriterio | Dimensiones, criterios, métodos (AHP, ELECTRE) |
| `visor/` | Visor | Capas, métricas de viento, medir, metadatos |
| `modelador/` | Modelador | Crear un escenario, eólica, geotermia, pesos |
| `simulador/` | Simulador eléctrico | Flujo de potencia, aptitud eléctrica |
| `proyectos/` | Proyectos y resultados | Estados, resultados, comparación, informes PDF |
| `recursos/` | Curso y recursos | Biblioteca, curso |
| `cuenta/` | Cuenta | Registro, inicio de sesión |

## Subir una página nueva (desde el navegador, sin instalar nada)

1. Descarga [`plantilla.md`](documentacion/plantilla.md), llénala y guárdala con el nombre de tu página: minúsculas,
   sin tildes, con guiones (`crear-un-escenario.md`). Ese nombre es su dirección: `…/modelador/crear-un-escenario/`.
2. En GitHub, entra a la carpeta de tu sección dentro de `documentacion/src/content/docs/`
   (por ejemplo, `documentacion/src/content/docs/modelador`).
3. Pulsa **Add file › Upload files** y arrastra tu `.md`. Si tiene imágenes, arrastra también la carpeta `img/`.
4. Abajo, marca **Create a new branch for this commit and start a pull request** y pulsa **Propose changes** y luego
   **Create pull request**.

Listo. El revisor la lee y la acepta; la página aparece sola en el menú de su sección.

## Corregir una página

Abre el `.md` en GitHub, pulsa el lápiz ✏️, cambia el texto y pulsa **Commit changes…** con la opción
**Create a new branch… and start a pull request**.

## Cómo se escribe

Todas las páginas son `.md`: no se suben archivos `.html`. Si tienes tu contenido en HTML (o en Word), pásalo a la
plantilla o mándaselo al revisor para que lo convierta.

El encabezado (entre las líneas `---`) lleva `title` y `description`; el título **no** se repite en el texto.
`sidebar.order` ordena las páginas dentro de su sección (1 va primero).

| Quiero… | Escribo |
|---|---|
| Un apartado | `## Nombre del apartado` (cada uno se puede enlazar directo) |
| Un botón o campo de la pantalla | `**Guardar**` |
| Una imagen | `![Qué muestra](./img/crear-un-escenario-01-mapa.png)` |
| Un enlace a otra página de la ayuda | `[Dimensiones](/multicriterio/dimensiones/)` |
| Un enlace a un apartado | `[Dimensión técnica](/multicriterio/dimensiones/#dimensión-técnica)` |

Las imágenes van en la carpeta `img/` de tu sección, con el nombre de tu página delante para no chocar con las de otros.

Avisos (cambia `tip` por `note`, `caution` o `danger`; el texto entre corchetes es opcional):

```markdown
:::tip[Consejo]
Texto del aviso.
:::
```

Pregunta que se abre al hacer clic:

```markdown
<details>
<summary>¿Una pregunta frecuente?</summary>

La respuesta.

</details>
```

## Sección nueva

Una carpeta que no está en la tabla necesita una línea en `SECTIONS`, en `documentacion/astro.config.mjs`. Pídela al
revisor.

## ¿Cuándo sale publicado?

Cuando el revisor acepta el pull request y se vuelve a publicar el sitio (ver [Publicar](#publicar)).

## Vista previa (opcional, necesita [Node.js](https://nodejs.org))

```bash
cd documentacion
npm install
npm run dev
```

y abre <http://localhost:4321>. Los cambios en los `.md` se ven al guardar.

## Publicar

1. En `documentacion/`, copia `.env.example` como `.env` y pon las direcciones: `SITE_URL` (dónde queda la ayuda, puede
   llevar ruta) y `PLATFORM_URL` (a dónde lleva «← Volver a Suélica»).
2. Compila:

   ```bash
   cd documentacion
   npm install
   npm run build
   ```

3. Sube el contenido de la carpeta `documentacion/dist/` al servidor (cualquier hosting de archivos estáticos sirve).

Si cambia el dominio, solo se cambia `.env` y se repiten los pasos 2 y 3. Los enlaces entre páginas se ajustan solos.
