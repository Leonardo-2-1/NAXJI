# Procedencia y método de recopilación

Esta colección añade evidencias gráficas y documentación. No modifica código funcional, modelos, archivos SQL, informes académicos ni el informe integral de pruebas. No se ejecutaron pruebas contra producción ni escaneos ZAP nuevos.

## Tipos y fechas

- **captura real**: captura efectiva de una interfaz, con el entorno indicado. Las diez HU originales son de una demo en memoria; las tres posteriores usan HTTP interceptado. Ninguna se atribuye a una sesión institucional.
- **reporte histórico**: imagen tomada ahora de un log, JSON, notebook o HTML original. Los logs están abiertos en un visor de navegador y no imitan una terminal ejecutándose. Las seis suites locales nuevas también se documentan mediante su salida real conservada, no por un montaje de consola. La fecha original de esas suites es la de ejecución, separada de la fecha de recopilación.
- **gráfico nativo**: SVG de Understand ya exportado por la herramienta, preservado byte a byte como archivo compañero y mostrado a buena resolución en un navegador.
- **gráfico derivado**: visualización creada exclusivamente a partir de datos o documentos fuente conservados. No es una captura de una herramienta de análisis.

La fecha de recopilación usa America/Lima: 2026-12-03. Los timestamps UTC originales del 2026-12-04 corresponden a la noche del 03/12 en Lima; se conservan sin alterarlos. “No consta” significa que no se inventó una fecha o commit ausente. El commit evaluado de cada entrada es independiente del commit que publica esta colección. Los archivos fuente pueden estar almacenados en un commit posterior a su ejecución: la URL de consulta no cambia su corte histórico.

## Transformaciones explícitas

1. Diez JPEG originales → PNG, sin recortar, retocar ni reescalar. Se verifica SHA-256 del original y equivalencia exacta de los píxeles RGB decodificados. El cambio de formato no recupera detalle perdido por JPEG.
2. HTML de ZAP y Understand → captura de Chromium, con un encabezado que identifica reporte histórico, fuente, commit y fecha. Ese encabezado existe solo en la vista de captura; los originales no se editan. Las vistas con scroll muestran secciones indicadas por su ID. Las páginas nativas se capturan en una ventana, no se afirma que la imagen contenga todas las filas del reporte.
3. Los tokens Bearer/JWT, si aparecen en texto del HTML, se ocultan únicamente en la vista antes de fotografiarla. Las limitaciones del manifiesto registran las ocultaciones efectuadas; no se cambian alertas, métricas ni resultados.
4. JSON/JSONL → tablas, histogramas, series CPU/RSS y matrices con **Matplotlib 3.11.2**. Cada imagen dice gráfico derivado y enlaza su fuente y límites. Las cifras originales no se reescriben. Los JSON/JSONL canónicos de la carga y las métricas se incluyen en `fuentes/originales` para verificación offline.
5. Cinco `.mmd` → SVG y PNG con **Mermaid 12.4.1**, renderizado local. Cuatro se aceptan directamente. `secuencia-revision.mmd` contiene un punto y coma en una nota que el parser trata como separador y rechaza. Solo para la entrada al renderer se codificó `decision; no duplica` como `decision#59; no duplica`. La nota visible mantiene el punto y coma. El archivo original no se modifica. Se conservan original, entrada y huellas en `fuentes/mermaid/ajuste-render-secuencia.json`. No cambian entidades ni relaciones.
6. Notebook → selección de celdas originales, identificadas por su índice base cero. No se ejecuta. El archivo localizado coincide por hash con la auditoría y carece de salidas guardadas. Las vistas se rotulan como documentación, sin acreditar entrenamiento ejecutado.
7. Captura de GitHub Actions → página pública real del run 47248273016. Los extractos literales del log se agrupan por tema. El recibo de la API se conserva tal como se recibió, incluyendo estados de pasos transitorios; el estado final del run es success. El log respalda 383 passed/21 skipped de backend y 61 de frontend.

Renderizador de capturas: Chromium 1255 mediante Playwright, viewport 1450/1550/1600 px según reporte, deviceScaleFactor 2; las HU conservan 1707 × 1019. Las dimensiones efectivas y SHA-256 de cada imagen figuran en el manifiesto. Abrir a tamaño original para leer. No se usaron imágenes generadas por IA.

## Cortes y límites que deben acompañar las figuras

| Bloque | Corte / alcance |
| --- | --- |
| Diez HU | 26/11/2026, commit 2679b0e. Auth, Storage, predictor, generador y embeddings de prueba; revisión/decisión simuladas en el flujo de software. Los botones de exportación visibles no prueban por sí solos una descarga. |
| UI posterior | 03/12/2026, cc2efb54. Capturas Chromium con HTTP interceptado, datos ficticios. |
| Suites locales nuevas | Base 69cf90e, sin servicios externos; 24 PMV1, 31 PMV2, 18 PMV3, 13 arquitectura, 14 SQL y 23 seguridad. No se suman como si fueran una suite independiente de backend completo; hay posible solapamiento. Una advertencia por suite se conserva. |
| Persistencia | Cinco pruebas con PostgreSQL aislado de la entrega anterior; no Supabase compartido. |
| ML | 200 casos sintéticos, split reconstruido 140/30/30, test30 y sondeo adicional60. No se reentrenan artefactos. La versión contiene RF, pero los algoritmos reales registrados son LogisticRegression y OneVsRestClassifier. Macro de tipo sobre cuatro etiquetas de catálogo incluye Memorando sin soporte (0.75 en test30), distinto del macro de tres clases de la PoC (1.0). El control de un solo caso tiene accuracy 0 e independencia false; se muestra como control, no evaluación de calidad. |
| RAG sintético | Embeddings bge-m3 reales de 1024 dimensiones; evaluación de cosine exhaustivo Python sin PostgreSQL ni LLM. Los reportes de integración pgvector/Ollama se separan. |
| RAG MINAM | PDF real; PostgreSQL/pgvector + embeddings reales; Auth/Storage dobles, sin LLM. 26 fragmentos, seis positivas y dos negativas. Hit@1=4/6, Hit@k=5/6; MINAM-04 es positiva sin resultado. En el gráfico, ausencia de barra no es similitud medida igual a cero. |
| Carga 750 | e4f4ecf, 750 llamadas HTTP; 125 rechazos previstos, cero errores inesperados. 45.8246711 s, 16.36672958 HTTP/s, máximo configurado cuatro en fases fijas, sin ramp-up. Auth/Storage/LLM/embeddings/decisión humana con dobles declarados. No se confunde con otra campaña funcional preparada pero aún no ejecutada. |
| Recursos | Proceso arnés + API; no incluye PostgreSQL/GPU. CPU multicore >100% es válida. No hay timestamps por transacción para inventar throughput/concurrencia temporales. No mide energía, CO₂ ni ahorro de papel. |
| ZAP | 2.17.0, Docker aislado, fases antes/antes-02/después. Primera API con cobertura limitada; repetición corregida conservada. Después quedan informativas. Sin producción ni certificación de ausencia de vulnerabilidades. |
| Understand | 8.1.1269, commit 67d9db2f5591c1b08cb85cfe5f81dbd0ad311da9. 149 archivos propios, 0 errores, 224 advertencias; cinco simbólicos Standard fuera del alcance propio. Métricas sin normalizar ni atribuir al código actual. Reportes HTML y gráficos nativos, GUI pendiente. La miniatura de burbujas nativa no tiene nombres de funciones; consultar el reporte de funciones. |
| Ingeniería inversa | Doce entregables históricos, cierre documental 4f4d294. Extractos limitados, documentos completos enlazados; variables sin valores privados. Los Mermaid son derivados de esas fuentes, no gráficos de Understand. |
| Docker | Logs históricos: primera construcción falló por timeout de PyPI, reintento exitoso; wheel/sdist; smoke d257eb6, red none, UID10001, health200. Configuración pública y CI acreditan preparación; no despliegue externo. |
| FURPS+ / ICACIT | Correspondencia documental con evidencias existentes; sin nuevas encuestas, mediciones ambientales, actas, puntuaciones ni resultados institucionales. |

El fallo inicial de build sigue disponible en [su log original](https://github.com/N-stack22/NAXJI---Copilot-Municipal/blob/main/docs/evidencias/cierre-seguridad-20261126/empaquetado/docker-build.log); la figura DOCKER-BUILD muestra el reintento exitoso, sin borrar ese antecedente. Las 21 pruebas omitidas del job de CI permanecen en su log y la figura de resumen. Los CSV y JSON no asignan “aprobada” a una prueba no ejecutada.

## Integridad

`manifest.csv` y `manifest.json` incluyen fuentes, fechas, entorno, commit, tipo, límites, pies de figura, dimensiones y SHA-256. `FUENTES.json` registra copias exactas seleccionadas. `SHA256SUMS.json` lista todos los archivos de la colección excepto él mismo; el ZIP exterior incluye ese manifiesto. La SHA del ZIP se publica como archivo hermano. El commit final de publicación se consulta en el historial Git para evitar una referencia circular dentro del propio archivo.
