# Alan Fit — app de iPhone

Envoltorio nativo (Capacitor) de https://alanfit.vercel.app. Solo contiene la app de iPhone; el código de la web está en otro repositorio privado.
Compilación: `.github/workflows/ios.yml` (macOS de GitHub → TestFlight). Detalles en [`native/README.md`](native/README.md).

## Ficha de App Store (textos, capturas y envío a revisión)

Workflow **Actions → "App Store → ficha" → Run workflow**. No compila la app: sube a App Store Connect lo que hay en `store/`.

- `store/metadata/<idioma>/` — nombre, subtítulo, descripción, palabras clave, texto promocional y novedades (es-MX, pt-BR, en-US).
- `store/metadata/review_information/notes.txt` — notas para el revisor de Apple.
- `store/screenshots/<idioma>/` — 5 capturas de iPhone 6,9″ (1320 × 2868) por idioma.

Por defecto **solo actualiza la ficha**. Si se tilda «Enviar a revisión de Apple», además elige el build (el más reciente o el número indicado) y lo envía.

Secretos extra (Settings → Secrets and variables → Actions → New repository secret). Van como secretos porque este repositorio es público:

| Secreto | Qué es |
|---|---|
| `REVIEW_DEMO_CODE` | Código del alumno de prueba que Alan crea en el panel |
| `REVIEW_FIRST_NAME`, `REVIEW_LAST_NAME` | Nombre de quien atiende si Apple llama |
| `REVIEW_PHONE` | Teléfono con código de país |
| `REVIEW_EMAIL` | Correo de contacto |

Se completan a mano en App Store Connect, una sola vez, porque la API no los cubre:

- Privacidad de la app.
- Clasificación por edad.
- Precio (Gratis) y disponibilidad por país.
