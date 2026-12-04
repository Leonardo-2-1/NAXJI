# NAXJI — Evidencias gráficas finales

Colección del **03/12/2026, America/Lima**, preparada sobre `main` **69cf90ebc291b7f3fdb6142048df6a576f668334**. Incluye **110 PNG**, los diez originales de HU conservando PMV/identificador, cuatro SVG nativos de Understand y cinco diagramas Mermaid en PNG/SVG. Se publican únicamente evidencias y documentación; los informes académicos y el código funcional permanecen intactos.

## Accesos

- [Descargar ZIP completo](../capturas-pruebas-final.zip) · [SHA-256 del ZIP](../capturas-pruebas-final.zip.sha256).
- [Índice con todos los datos (CSV)](manifest.csv) · [JSON](manifest.json).
- [Matriz de cobertura gráfica](MATRIZ_COBERTURA.md) · [CSV](matriz-cobertura.csv).
- [Capturas pendientes y ventanas exactas para Understand](CAPTURAS_PENDIENTES.md).
- [Método, procedencia y límites](PROCEDENCIA.md) · [Huellas de archivos](SHA256SUMS.json).
- [Galería local con búsqueda](index.html): extrae el ZIP y abre este archivo en tu navegador; GitHub muestra su código HTML.

## Cómo usar las imágenes

Abre cada PNG a tamaño original y toma el pie de figura sugerido del manifiesto. Conserva con la figura su fecha original, entorno, commit y límites. **Las diez HU son capturas reales de una demostración con dobles**, no de servicios de producción. Las tres capturas posteriores de revisión/borradores también usan HTTP interceptado y se incluyen por separado. Los resultados con PostgreSQL, embeddings u Ollama reales se documentan en los reportes RAG identificando qué componentes siguen usando dobles.

Los logs abiertos en navegador están rotulados como reportes; no simulan una terminal. Las seis suites específicas nuevas sí se ejecutaron localmente y conservan su salida. CI de `69cf90e`: **383 passed / 21 skipped backend**, **61 frontend**, compilación/empaquetado/Docker correctos. No se suman suites solapadas. Los timestamps UTC del 04/12 corresponden a la noche del 03/12 en Lima.

Understand tiene reportes HTML y gráficos nativos históricos de **8.1.1269 / 67d9db2**. Falta la GUI; las ventanas precisas se indican en pendientes. El notebook original coincide por hash, pero no guarda outputs: sus celdas se muestran como documento, sin reentrenar. La carga original es de **750 llamadas HTTP**, no 750 flujos completos: **125 rechazos previstos y cero errores inesperados**. La prueba de Docker es local; no acredita despliegue externo. Ninguna figura proviene de un generador de imágenes IA.

## Carpetas

| Carpeta | PNG | Contenido |
| --- | --- | --- |
| [01-PMV1](01-PMV1/) | 3 | PMV1 |
| [02-PMV2](02-PMV2/) | 3 | PMV2 |
| [03-PMV3](03-PMV3/) | 7 | PMV3 |
| [04-Pruebas-Automatizadas](04-Pruebas-Automatizadas/) | 9 | Pruebas Automatizadas |
| [05-Machine-Learning](05-Machine-Learning/) | 14 | Machine Learning |
| [06-RAG](06-RAG/) | 6 | RAG |
| [07-Arquitectura](07-Arquitectura/) | 4 | Arquitectura |
| [08-Carga-750](08-Carga-750/) | 6 | Carga 750 |
| [09-FURPS](09-FURPS/) | 1 | FURPS |
| [10-OWASP-ZAP](10-OWASP-ZAP/) | 11 | OWASP ZAP |
| [11-Understand](11-Understand/) | 17 | Understand |
| [12-Ingenieria-Inversa](12-Ingenieria-Inversa/) | 17 | Ingenieria Inversa |
| [13-ICACIT](13-ICACIT/) | 1 | ICACIT |
| [14-GitHub-Actions](14-GitHub-Actions/) | 5 | GitHub Actions |
| [15-Docker](15-Docker/) | 6 | Docker |

## Índice de capturas

El CSV contiene las doce columnas solicitadas, más huellas, dimensiones, vínculos y relaciones de trazabilidad. Se reutiliza una misma imagen desde diferentes criterios para evitar copias duplicadas.

### 01-PMV1

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [PMV1-HU-001](01-PMV1/PMV1-HU-001.png) | Iniciar sesión | captura real | Pantalla de acceso con identidad de demostración. |
| [PMV1-HU-002](01-PMV1/PMV1-HU-002.png) | Seleccionar plantilla y registrar datos | captura real | Plantilla de inspección, estructura de salida, área y datos obligatorios. |
| [PMV1-HU-IA-01](01-PMV1/PMV1-HU-IA-01.png) | Generar borrador asistido | captura real | Versión guardada con encabezado y contenido producido por el generador de demostración. |

### 02-PMV2

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [PMV2-HU-003](02-PMV2/PMV2-HU-003.png) | Cargar y procesar documentos | captura real | Formulario documental y fuente ficticia INDEXADA con un fragmento. La fuente inicial se preparó mediante los casos de uso del backend. |
| [PMV2-HU-IA-02](02-PMV2/PMV2-HU-IA-02.png) | Recuperar fuentes autorizadas | captura real | Fuente recuperada, localización, similitud y texto del fragmento. La similitud procede de embeddings de prueba, no mide calidad semántica real. |
| [PMV2-HU-IA-03](02-PMV2/PMV2-HU-IA-03.png) | Mostrar citas y procedencia | captura real | Referencia del fragmento, procedencia, pasaje vinculado y descarga del original autorizado. |

### 03-PMV3

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [PMV3-HU-IA-04](03-PMV3/PMV3-HU-IA-04.png) | Señalar contenido sin respaldo suficiente | captura real | Advertencias por sección: fuente por contrastar, ausencia de cita y contenido pendiente. |
| [PMV3-HU-004](03-PMV3/PMV3-HU-004.png) | Editar, aprobar o rechazar borrador | captura real | Nueva versión editada por el revisor, justificaciones y opciones de decisión. La captura es anterior al rechazo simulado que después se ve en auditoría. |
| [PMV3-HU-005](03-PMV3/PMV3-HU-005.png) | Consultar versiones y exportar informe | captura real | Registro de versiones y decisión simulada, con botones de descarga DOCX/PDF aprobados. La imagen muestra los controles; no acredita por sí sola una descarga. |
| [PMV3-HU-006](03-PMV3/PMV3-HU-006.png) | Consultar auditoría | captura real | Tabla administrativa con usuario, acción, informe, fecha y hora; incluye edición y rechazo realizados durante la sesión. |
| [UI-REVISION-20261203](03-PMV3/UI-REVISION-20261203.png) | Interfaz posterior de revisión | captura real | Captura Chromium de la mejora de revisión y borradores |
| [UI-RESPALDO-20261203](03-PMV3/UI-RESPALDO-20261203.png) | Respaldo y comprobaciones en interfaz posterior | captura real | Captura Chromium de la mejora de revisión y borradores |
| [UI-BORRADORES-20261203](03-PMV3/UI-BORRADORES-20261203.png) | Listado para continuar borradores | captura real | Captura Chromium de la mejora de revisión y borradores |

### 04-Pruebas-Automatizadas

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [QA-PYTEST-HISTORICO](04-Pruebas-Automatizadas/QA-PYTEST-HISTORICO.png) | Backend completo: ejecución histórica de pytest | reporte histórico | Código de salida original: 0 |
| [QA-FRONTEND-HISTORICO](04-Pruebas-Automatizadas/QA-FRONTEND-HISTORICO.png) | Frontend: resultado histórico | reporte histórico | Código de salida original: 0 |
| [QA-ESLINT-HISTORICO](04-Pruebas-Automatizadas/QA-ESLINT-HISTORICO.png) | ESLint: registro histórico | reporte histórico | Código de salida original: 0 |
| [QA-BUILD-HISTORICO](04-Pruebas-Automatizadas/QA-BUILD-HISTORICO.png) | Compilación frontend: registro histórico | reporte histórico | Código de salida original: 0 |
| [QA-PMV1](04-Pruebas-Automatizadas/QA-PMV1.png) | Pruebas específicas: pmv1 | reporte histórico | 24 passed, 1 warning in 0.53s |
| [QA-PMV2](04-Pruebas-Automatizadas/QA-PMV2.png) | Pruebas específicas: pmv2 | reporte histórico | 31 passed, 1 warning in 0.84s |
| [QA-PMV3](04-Pruebas-Automatizadas/QA-PMV3.png) | Pruebas específicas: pmv3 | reporte histórico | 18 passed, 1 warning in 0.85s |
| [QA-SEGURIDAD](04-Pruebas-Automatizadas/QA-SEGURIDAD.png) | Pruebas específicas: seguridad | reporte histórico | 23 passed, 1 warning in 0.95s |
| [QA-PERSISTENCIA](04-Pruebas-Automatizadas/QA-PERSISTENCIA.png) | Persistencia y revisión con PostgreSQL aislado | reporte histórico | 5 passed, 1 warning in 4.58s |

### 05-Machine-Learning

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [ML-NOTEBOOK](05-Machine-Learning/ML-NOTEBOOK.png) | Notebook original de la PoC: estructura y procedencia | reporte histórico | Archivo original localizado; SHA-256 coincide con la auditoría. No tiene salidas guardadas. |
| [ML-ENTRENAMIENTO-DEFINIDO](05-Machine-Learning/ML-ENTRENAMIENTO-DEFINIDO.png) | Notebook original: celdas de entrenamiento sin ejecutar | reporte histórico | Archivo original localizado; SHA-256 coincide con la auditoría. No tiene salidas guardadas. |
| [ML-EVALUACION-DEFINIDA](05-Machine-Learning/ML-EVALUACION-DEFINIDA.png) | Notebook original: celdas de evaluación sin ejecutar | reporte histórico | Archivo original localizado; SHA-256 coincide con la auditoría. No tiene salidas guardadas. |
| [ML-METRICAS-TEST30](05-Machine-Learning/ML-METRICAS-TEST30.png) | Accuracy, precision, recall y F1 — TEST30 | reporte histórico | Métricas originales, sin recalcular ni reentrenar |
| [ML-MATRIZ-TEST30-TIPO_INFORME](05-Machine-Learning/ML-MATRIZ-TEST30-TIPO_INFORME.png) | Matriz de confusión · TEST30 · tipo_informe | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |
| [ML-MATRIZ-TEST30-AREA_DESTINO](05-Machine-Learning/ML-MATRIZ-TEST30-AREA_DESTINO.png) | Matriz de confusión · TEST30 · area_destino | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |
| [ML-MATRICES-TEMAS-TEST30](05-Machine-Learning/ML-MATRICES-TEMAS-TEST30.png) | Matrices por tema normativo · TEST30 | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |
| [ML-METRICAS-SONDEO60](05-Machine-Learning/ML-METRICAS-SONDEO60.png) | Accuracy, precision, recall y F1 — SONDEO60 | reporte histórico | Métricas originales, sin recalcular ni reentrenar |
| [ML-MATRIZ-SONDEO60-TIPO_INFORME](05-Machine-Learning/ML-MATRIZ-SONDEO60-TIPO_INFORME.png) | Matriz de confusión · SONDEO60 · tipo_informe | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |
| [ML-MATRIZ-SONDEO60-AREA_DESTINO](05-Machine-Learning/ML-MATRIZ-SONDEO60-AREA_DESTINO.png) | Matriz de confusión · SONDEO60 · area_destino | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |
| [ML-MATRICES-TEMAS-SONDEO60](05-Machine-Learning/ML-MATRICES-TEMAS-SONDEO60.png) | Matrices por tema normativo · SONDEO60 | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |
| [ML-CONTROL-HERRAMIENTA](05-Machine-Learning/ML-CONTROL-HERRAMIENTA.png) | Control sintético de la herramienta de evaluación | reporte histórico | Un caso, independencia=false; accuracy de tipo=0.0 |
| [ML-PROCEDENCIA](05-Machine-Learning/ML-PROCEDENCIA.png) | Particiones, equivalencia de artefactos y limitaciones | reporte histórico | 200 casos; partición 140/30/30; coincidencia de artefactos y umbral 0.25 |
| [ML-INFERENCIAS-REALES](05-Machine-Learning/ML-INFERENCIAS-REALES.png) | Inferencias locales reales de los artefactos existentes | reporte histórico | Tres ejemplos sin etiquetas verdaderas; validación humana pendiente |

### 06-RAG

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [RAG-PGVECTOR](06-RAG/RAG-PGVECTOR.png) | Recuperación pgvector y similitud con embeddings reales | reporte histórico | Adaptador de recuperación PostgreSQL+pgvector y bge-m3 reales; corpus sintético |
| [RAG-CITAS](06-RAG/RAG-CITAS.png) | Carga, procesamiento, fuentes y citas: recorrido registrado | reporte histórico | PostgreSQL+pgvector, embeddings y Ollama reales; Storage y Auth con dobles |
| [RAG-SIN-COINCIDENCIAS](06-RAG/RAG-SIN-COINCIDENCIAS.png) | Consulta sin coincidencias: registro original | reporte histórico | PostgreSQL+pgvector, embeddings y Ollama reales; Storage y Auth con dobles |
| [RAG-CORPUS-SINTETICO](06-RAG/RAG-CORPUS-SINTETICO.png) | Evaluación del corpus sintético: umbral y top-k | reporte histórico | 18 combinaciones de recuperación registradas |
| [RAG-MINAM](06-RAG/RAG-MINAM.png) | Evaluación MINAM: recuperaciones y consultas negativas | reporte histórico | 26 fragmentos; 6 positivas y 2 negativas; Hit@k=5/6 |
| [RAG-MINAM-SIMILITUD](06-RAG/RAG-MINAM-SIMILITUD.png) | MINAM: similitud y ausencia de resultados | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |

### 07-Arquitectura

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [QA-ARQUITECTURA](07-Arquitectura/QA-ARQUITECTURA.png) | Pruebas específicas: arquitectura | reporte histórico | 13 passed, 1 warning in 0.47s |
| [QA-SQL](07-Arquitectura/QA-SQL.png) | Pruebas específicas: sql | reporte histórico | 14 passed, 1 warning in 0.30s |
| [QA-ARQUITECTURA-HISTORICA](07-Arquitectura/QA-ARQUITECTURA-HISTORICA.png) | Arquitectura hexagonal y separación SQL: corte Understand | reporte histórico | 27 passed, 1 warning in 0.80s |
| [UND-VERIFICACION-HEXAGONAL](07-Arquitectura/UND-VERIFICACION-HEXAGONAL.png) | Dependencias hexagonales: verificación original | reporte histórico | Cero infracciones resueltas del núcleo |

### 08-Carga-750

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [CARGA-RESUMEN](08-Carga-750/CARGA-RESUMEN.png) | 750 llamadas HTTP: resultados originales | reporte histórico | 750 esperadas; 125 rechazos previstos; 0 errores inesperados |
| [CARGA-OPERACIONES](08-Carga-750/CARGA-OPERACIONES.png) | Distribución de llamadas y rechazos previstos por familia | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |
| [CARGA-LATENCIAS](08-Carga-750/CARGA-LATENCIAS.png) | Distribución de latencias y P50 / P95 / P99 | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |
| [CARGA-PERCENTILES](08-Carga-750/CARGA-PERCENTILES.png) | Percentiles originales por familia | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |
| [CARGA-CPU-MEMORIA](08-Carga-750/CARGA-CPU-MEMORIA.png) | CPU y memoria: muestras originales | gráfico derivado | Gráfico calculado exclusivamente de los datos de la fuente |
| [CARGA-JSONL](08-Carga-750/CARGA-JSONL.png) | Muestra del registro transaccional original | reporte histórico | Primeras ocho transacciones y resumen completo conservados |

### 09-FURPS

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [MAPA-FURPS](09-FURPS/MAPA-FURPS.png) | Correspondencia gráfica FURPS+ | gráfico derivado | Relación documental de criterios y evidencias disponibles |

### 10-OWASP-ZAP

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [ZAP-ANTES-FRONTEND](10-OWASP-ZAP/ZAP-ANTES-FRONTEND.png) | OWASP ZAP: frontend — antes | reporte histórico | Reporte HTML original abierto en Chromium |
| [ZAP-ANTES-API](10-OWASP-ZAP/ZAP-ANTES-API.png) | OWASP ZAP: api-funcionario — antes | reporte histórico | Reporte HTML original abierto en Chromium |
| [ZAP-ANTES-02-FRONTEND](10-OWASP-ZAP/ZAP-ANTES-02-FRONTEND.png) | OWASP ZAP: frontend — antes-02 | reporte histórico | Reporte HTML original abierto en Chromium |
| [ZAP-ANTES-02-API](10-OWASP-ZAP/ZAP-ANTES-02-API.png) | OWASP ZAP: api-funcionario — antes-02 | reporte histórico | Reporte HTML original abierto en Chromium |
| [ZAP-DESPUES-FRONTEND](10-OWASP-ZAP/ZAP-DESPUES-FRONTEND.png) | OWASP ZAP: frontend — despues | reporte histórico | Reporte HTML original abierto en Chromium |
| [ZAP-DESPUES-API](10-OWASP-ZAP/ZAP-DESPUES-API.png) | OWASP ZAP: api-funcionario — despues | reporte histórico | Reporte HTML original abierto en Chromium |
| [ZAP-COMPARACION](10-OWASP-ZAP/ZAP-COMPARACION.png) | Comparación original de alertas ZAP | reporte histórico | Se conservan todas las fases y alertas informativas |
| [ZAP-ALERTAS-MEDIAS](10-OWASP-ZAP/ZAP-ALERTAS-MEDIAS.png) | Alertas medias: CSP y protección contra marcos | reporte histórico | Detalle del HTML original |
| [ZAP-ALERTAS-BAJAS](10-OWASP-ZAP/ZAP-ALERTAS-BAJAS.png) | Alerta baja: falta de nosniff | reporte histórico | Detalle del HTML original |
| [ZAP-INFORMATIVAS](10-OWASP-ZAP/ZAP-INFORMATIVAS.png) | Alertas informativas restantes | reporte histórico | Detalle del HTML original |
| [ZAP-CABECERAS](10-OWASP-ZAP/ZAP-CABECERAS.png) | CSP, protección contra marcos y nosniff: configuración de entrega | reporte histórico | Cabeceras presentes en el archivo de despliegue |

### 11-Understand

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [UND-RESUMEN](11-Understand/UND-RESUMEN.png) | Understand: resumen original de métricas | reporte histórico | 149 archivos; 0 errores y 224 advertencias |
| [UND-COMPLEJIDAD](11-Understand/UND-COMPLEJIDAD.png) | Understand: reporte nativo de complejidad | reporte histórico | Reporte HTML nativo original abierto en navegador |
| [UND-LINEAS](11-Understand/UND-LINEAS.png) | Understand: reporte nativo de líneas | reporte histórico | Reporte HTML nativo original abierto en navegador |
| [UND-CLASES](11-Understand/UND-CLASES.png) | Understand: clases y funciones | reporte histórico | Reporte HTML nativo original abierto en navegador |
| [UND-FUNCIONES-COMPLEJAS](11-Understand/UND-FUNCIONES-COMPLEJAS.png) | Understand: funciones destacadas por el reporte | reporte histórico | Reporte HTML nativo original abierto en navegador |
| [UND-MANTENIBILIDAD-CLASES](11-Understand/UND-MANTENIBILIDAD-CLASES.png) | Understand: mantenibilidad por clases | reporte histórico | Reporte HTML nativo original abierto en navegador |
| [UND-ACOPLAMIENTO-CONTROL](11-Understand/UND-ACOPLAMIENTO-CONTROL.png) | Understand: acoplamiento de control | reporte histórico | Reporte HTML nativo original abierto en navegador |
| [UND-ACOPLAMIENTO-DATOS](11-Understand/UND-ACOPLAMIENTO-DATOS.png) | Understand: acoplamiento de datos | reporte histórico | Reporte HTML nativo original abierto en navegador |
| [UND-HEXAGONAL](11-Understand/UND-HEXAGONAL.png) | Diagrama nativo de dependencias hexagonales | gráfico nativo | Exportación SVG original de Understand |
| [UND-ESTRUCTURA](11-Understand/UND-ESTRUCTURA.png) | Diagrama nativo de estructura hexagonal | gráfico nativo | Exportación SVG original de Understand |
| [UND-DEPENDENCIAS](11-Understand/UND-DEPENDENCIAS.png) | Diagrama nativo de dependencias entre archivos | gráfico nativo | Exportación SVG original de Understand |
| [UND-BURBUJAS](11-Understand/UND-BURBUJAS.png) | Vista nativa compacta de complejidades | gráfico nativo | Exportación SVG original de Understand |
| [UND-ANALISIS](11-Understand/UND-ANALISIS.png) | Understand: finalización del análisis y advertencias | reporte histórico | Análisis original: 0 errores y 224 advertencias; extracto final del log |
| [UND-EXCLUSIONES](11-Understand/UND-EXCLUSIONES.png) | Understand: configuración y exclusiones | reporte histórico | Alcance de 149 archivos propios, Python y Web |
| [UND-MANTENIBILIDAD-METRICAS](11-Understand/UND-MANTENIBILIDAD-METRICAS.png) | Understand: índices originales de mantenibilidad | reporte histórico | Sonargraph proyecto 84.44774960712785; Halstead proyecto null |
| [UND-ARCHIVOS-METRICAS](11-Understand/UND-ARCHIVOS-METRICAS.png) | Understand: archivos, líneas, clases y funciones | reporte histórico | 149 archivos propios; 112 Python y 37 Web |
| [UND-ACOPLAMIENTO-METRICAS](11-Understand/UND-ACOPLAMIENTO-METRICAS.png) | Understand: fan-in y fan-out originales | reporte histórico | Fan-in mediana 2, máximo 34; fan-out mediana 3, máximo 42 |

### 12-Ingenieria-Inversa

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [INV-01](12-Ingenieria-Inversa/INV-01.png) | Prompt 1: Descubrimiento Tecnológico | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-02](12-Ingenieria-Inversa/INV-02.png) | Prompt 2: Detección Arquitectónica | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-03](12-Ingenieria-Inversa/INV-03.png) | Prompt 3: Dependencias | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-04](12-Ingenieria-Inversa/INV-04.png) | Prompt 4: Reconstrucción del Entorno | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-05](12-Ingenieria-Inversa/INV-05.png) | Prompt 5: Variables de Entorno | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-06](12-Ingenieria-Inversa/INV-06.png) | Prompt 6: Análisis de Logs | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-07](12-Ingenieria-Inversa/INV-07.png) | Prompt 7: Descubrimiento Funcional | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-08](12-Ingenieria-Inversa/INV-08.png) | Prompt 8: Reconstrucción del Dominio | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-09](12-Ingenieria-Inversa/INV-09.png) | Prompt 9: Reconstrucción Arquitectónica | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-10](12-Ingenieria-Inversa/INV-10.png) | Prompt 10: Evaluación Arquitectónica | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-11](12-Ingenieria-Inversa/INV-11.png) | Prompt 11: Hallazgos | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [INV-12](12-Ingenieria-Inversa/INV-12.png) | Prompt 12: Generador Final | reporte histórico | Extracto del entregable original, renderizado sin modificar su archivo |
| [MERMAID-CLASES-DOMINIO](12-Ingenieria-Inversa/MERMAID-CLASES-DOMINIO.png) | Diagrama original: clases-dominio | gráfico derivado | Renderizado de la fuente Mermaid exacta |
| [MERMAID-ESTADOS-DOCUMENTO](12-Ingenieria-Inversa/MERMAID-ESTADOS-DOCUMENTO.png) | Diagrama original: estados-documento | gráfico derivado | Renderizado de la fuente Mermaid exacta |
| [MERMAID-ESTADOS-INFORME](12-Ingenieria-Inversa/MERMAID-ESTADOS-INFORME.png) | Diagrama original: estados-informe | gráfico derivado | Renderizado de la fuente Mermaid exacta |
| [MERMAID-ESTADOS-SOLICITUD](12-Ingenieria-Inversa/MERMAID-ESTADOS-SOLICITUD.png) | Diagrama original: estados-solicitud | gráfico derivado | Renderizado de la fuente Mermaid exacta |
| [MERMAID-SECUENCIA-REVISION](12-Ingenieria-Inversa/MERMAID-SECUENCIA-REVISION.png) | Diagrama original: secuencia-revision | gráfico derivado | Secuencia renderizada; punto y coma de una nota codificado para el parser, sin cambio de texto visible |

### 13-ICACIT

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [MAPA-ICACIT](13-ICACIT/MAPA-ICACIT.png) | Correspondencia gráfica de las siete competencias ICACIT | gráfico derivado | Relación documental de criterios y evidencias disponibles |

### 14-GitHub-Actions

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [CI-MAIN-METADATOS](14-GitHub-Actions/CI-MAIN-METADATOS.png) | GitHub Actions: recibo de main | reporte histórico | Calidad aislada: success, ejecución 47248273016 |
| [CI-MAIN-PAGINA](14-GitHub-Actions/CI-MAIN-PAGINA.png) | GitHub Actions aprobado: página real del run | captura real | Página del run de main capturada en Chromium |
| [CI-BACKEND](14-GitHub-Actions/CI-BACKEND.png) | Backend aprobado en GitHub Actions | reporte histórico | 383 passed, 21 skipped en el job real de main |
| [CI-FRONTEND](14-GitHub-Actions/CI-FRONTEND.png) | Frontend aprobado en GitHub Actions | reporte histórico | 61 tests, 61 pass, 0 fail; compilación Vite completada |
| [CI-DOCKER](14-GitHub-Actions/CI-DOCKER.png) | Docker y paquete construidos en GitHub Actions | reporte histórico | Extracto literal de un job real aprobado |

### 15-Docker

| ID / imagen | Evaluación | Tipo | Resultado observado |
| --- | --- | --- | --- |
| [DOCKER-BUILD](15-Docker/DOCKER-BUILD.png) | Docker: construcción exitosa histórica | reporte histórico | Construcción Docker completada en el reintento; la primera tentativa falló por timeout de PyPI |
| [DOCKER-EMPAQUETADO](15-Docker/DOCKER-EMPAQUETADO.png) | Wheel y sdist: empaquetado histórico | reporte histórico | Successfully built naxji_copilot_municipal_backend-0.1.0.tar.gz and naxji_copilot_municipal_backend-0.1.0-py3-none-any.whl |
| [DOCKER-ARRANQUE](15-Docker/DOCKER-ARRANQUE.png) | Prueba de arranque: registro original | reporte histórico | Registro original conservado |
| [DOCKER-FALLO-CERRADO](15-Docker/DOCKER-FALLO-CERRADO.png) | Arranque sin configuración: fallo esperado | reporte histórico | Registro original conservado |
| [DOCKER-HEALTH](15-Docker/DOCKER-HEALTH.png) | Health check, usuario y red de la imagen | reporte histórico | Health=200; UID=10001; red=none; sin puertos publicados |
| [DOCKER-PREPARACION](15-Docker/DOCKER-PREPARACION.png) | Preparación del despliegue sin secretos | reporte histórico | Dockerfile y contrato de arranque del repositorio |
