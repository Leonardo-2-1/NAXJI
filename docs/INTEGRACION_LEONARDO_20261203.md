# Actualización de Leonardo-2-1/NAXJI — 3 de diciembre de 2026

Se integra `e0d186b` de `N-stack22/NAXJI---Copilot-Municipal` sobre `f8a558d`
de `Leonardo-2-1/NAXJI`, conservando ambos historiales. Son 16 commits entrantes:
mejoras de revisión, continuación de borradores, despliegue y documentación con
evidencias. Respaldo local: `respaldo/antes-actualizacion-20261203`.

El nuevo commit y el push usan la cuenta `Leonardo-2-1`; no se reescribe la autoría
de los commits históricos. La identidad local del repositorio usa el correo
noreply del identificador público de esa cuenta.

## Compatibilidad de la integración

El merge no produjo conflictos. Se conservan la cookie segura para Pages + Railway,
los controles CSRF/CORS y BasicAuth para generación, embeddings y diagnóstico.
La auditoría nueva compara código protegido con `7359a67`, anterior a los ajustes
de autenticación del destino. Su primera ejecución señaló únicamente
`ollama_adapter.py` y `embeddings_ollama.py` como cambios sin registrar.

Se verificó que ambos archivos coinciden exactamente con el contenido ya aprobado
de `f8a558d` y se añadieron sus dos SHA-256 al manifiesto
`scripts/revision_borradores_autorizados.json`. Se mantiene el control por contenido
exacto y el rechazo de cualquier modificación no registrada; no se cambió el
auditor ni se introdujeron excepciones por directorio.

## Validación local

- Pytest completo: `381 passed, 87 skipped, 1 warning in 57.63s` (salida 0).
  Se utilizó `.venv/Scripts/python.exe -m pytest -q -rs -p no:cacheprovider`
  con `--basetemp` único en `venv`. Servicios externos desactivados.
  Advertencia: deprecación de httpx en Starlette TestClient.
- ESLint: `npm run lint`, salida 0.
- Frontend completo: `npm run test:frontend`, 61 pruebas aprobadas, 0 fallidas,
  0 omitidas, salida 0 (`duration_ms 218445.2478`). Incluye continuación de
  borradores, recuperación, paginación, protección de cambios y revisión.
- Build React: `npm run build`, Vite 8.4.0, 116 módulos, salida 0, 1.03 s.
- Dependencias: `python -m pip check`, `No broken requirements found.`
- Empaquetado: `python -m build --outdir venv/package-20261203`, salida 0;
  sdist y wheel generados. Wheel revisado: 47 consultas SQL, 6 recursos de modelos
  y 1 plantilla DOCX.
- Auditoría estática final: 113 módulos, 622 importaciones, 16 adaptadores de
  persistencia y 47 recursos SQL. Sin infracciones, SQL incrustado ni cambios
  pendientes de autorización por hash; salida 0.
- Revisión de 312 archivos de texto modificados: sin coincidencias con los
  secretos locales ni los patrones de tokens/llaves revisados. `.env`,
  `.env.local` y `.env.auth-test` no están versionados.
- Diferencias propias de la integración frente al origen: `git diff --check
  origin/main`, salida 0. El control del conjunto entrante necesita reconocer
  CRLF (`core.whitespace=blank-at-eol,blank-at-eof,space-before-tab,cr-at-eol`):
  con esa configuración, `git diff --cached --check` devuelve 0. El control
  predeterminado interpreta los CRLF de evidencias con `-text` como espacios
  finales. Se conservaron sus bytes originales, sin reescribir las evidencias.

Las 87 pruebas omitidas requieren PostgreSQL/pgvector aislado, Supabase Auth u
Ollama reales; no se presentan como aprobadas. Docker está instalado pero su motor
Linux no está iniciado (`dockerDesktopLinuxEngine` no disponible); no se ejecutó
la validación local de la imagen. El workflow de GitHub conserva esa comprobación.

No se ejecutaron migraciones ni se modificaron datos o credenciales de Supabase.
No se alteró la configuración de Railway/Cloudflare. Los resultados históricos
incluidos desde el origen no sustituyen las pruebas locales de esta integración.
