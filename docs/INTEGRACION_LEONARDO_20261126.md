# Integración en Leonardo-2-1/NAXJI del 26 de noviembre de 2026

Origen: `N-stack22/NAXJI---Copilot-Municipal`, commit `7359a67`.
Destino: `Leonardo-2-1/NAXJI`, rama `main`, previamente en `2600dd6`.

Se combinan los 14 commits nuevos del origen con los ajustes del destino mediante
un merge que conserva ambos historiales. La operación se realiza en la copia
`NAXJI/NAXJI---Copilot-Municipal`; la copia anterior permanece sin modificaciones.

## Contenido y resolución de conflictos

La actualización incorpora revisión y auditoría PMV3, historial y exportación
aprobada, consultas SQL como recursos empaquetados, pruebas adicionales,
empaquetado Python, CI y documentación/capturas de los tres PMV.

Se resuelven los conflictos de configuración, cookies y dependencias conservando:

- BasicAuth opcional para Ollama en generación y embeddings. La nueva consulta
  `/ready` también lo utiliza para `/api/tags`; se prueban ambos modos con dobles.
- Cookie `SameSite=None; Secure; HttpOnly` por defecto para Pages + Railway.
  Se conserva la opción de `strict`/`lax` para otros despliegues HTTPS. `Secure`
  permanece obligatorio y creación/eliminación comparten los mismos atributos.
- Los controles Origin, X-NAXJI-Client, CORS explícito y las nuevas validaciones
  de orígenes del repositorio original.
- Las dependencias canónicas de `pyproject.toml`, referenciadas por
  `requirements.txt` y `requirements-pmv2.txt`, con SQL/modelos/plantillas como
  recursos instalables.

Se añadieron seis casos de regresión: los tres valores de SameSite en login,
logout y renovación rechazada, valor de SameSite inválido y diagnóstico Ollama
con/sin autenticación. Permanecen las pruebas BasicAuth del destino.

## Evidencias de esta ejecución

La validación usa un entorno `.venv` propio de la copia nueva y `npm ci` con su
lockfile. Comandos: `python -m pytest -q -rs -p no:cacheprovider --basetemp
venv/pytest-merge-<identificador>`, `npm run test:frontend`, `npm run lint`,
`npm run build`, `python -m pip check` y `python -m build --outdir venv/package-check`.
Las pruebas con servicios externos se mantuvieron desactivadas.

- Instalación frontend: 211 paquetes, auditoría sin vulnerabilidades reportadas.
- ESLint: salida 0.
- Build frontend: Vite 8.4.0, 111 módulos, salida 0 (`built in 1.62s`).
- Backend: `346 passed, 85 skipped, 1 warning in 57.79s`, salida 0. La advertencia
  corresponde a la deprecación del cliente httpx en Starlette TestClient.
- Dependencias Python: `No broken requirements found.`
- Empaquetado Python: sdist y wheel creados correctamente. El wheel contiene
  46 consultas SQL, 6 recursos de modelos y 1 plantilla DOCX.
- Primera ejecución frontend: 53 aprobadas y 2 fallidas (el subcaso de sesión
  recuperada y su grupo). Error: `Estado no alcanzado: NPreparando su espacioCargando
  el formulario de informes…`. La espera era de 100 iteraciones de 10 ms; se
  reemplazó por un plazo de 10 segundos y se desactivó el descubrimiento de
  dependencias del optimizador Vite en ese fixture. Se mantienen las aserciones
  y el recorrido de sesión real simulado, y se repite la suite completa.
- Frontend final: `tests 55`, `pass 55`, `fail 0`, `skipped 0`,
  `duration_ms 278747.9605`, salida 0. ESLint repetido tras el ajuste: salida 0.
- `git diff --cached --check`: salida 0, sin conflictos pendientes.

Las 85 pruebas backend omitidas requieren PostgreSQL/pgvector aislado, Supabase
Auth o servicios Ollama reales. No se presentan como pruebas aprobadas.
- Revisión de 611 archivos de texto: sin coincidencias con secretos locales ni
  patrones de claves/tokens revisados. Los `.env` privados no están versionados.

## Límites

Esta integración no aplica SQL, semillas ni cambios de configuración a Supabase,
Railway o Cloudflare. PMV2/RAG y PMV3 conservan su activación explícita por entorno.
El push a GitHub puede iniciar los flujos de CI o despliegue que el propietario
tenga configurados; su ejecución externa no se acredita con las pruebas locales.

Las evidencias históricas recibidas del origen conservan su atribución y no se
presentan como nuevas ejecuciones de esta integración.
