# Capturas pendientes y pasos manuales

Fecha de recopilación: 03/12/2026, America/Lima. Las imágenes disponibles ya están en el índice. Esta lista identifica lo que no se pudo capturar de forma auténtica; no debe sustituirse por un montaje.

## Understand — prioridad

En esta sesión no está disponible `node_repl`, requerido por la herramienta autorizada para controlar aplicaciones Windows. La guía de computer-use exige: “Use `node_repl` JavaScript for all Computer Use actions.” Por eso se recopilaron sus reportes HTML y gráficos nativos existentes; no se generaron imágenes que imiten la GUI.

1. Abre SciTools Understand desde Inicio. Usa **File → Open** para abrir la base privada que produjo los reportes cuyo título es `final-scope`. Debe corresponder al commit **67d9db2f5591c1b08cb85cfe5f81dbd0ad311da9**, Understand **8.1.1269**. No uses una base de otro corte para confirmar los valores históricos. Si no puedes identificar la base correcta, consérvalo como pendiente; no pulses Analyze sobre el código actual.
2. Confirma el alcance con [la lista original de archivos](https://github.com/N-stack22/NAXJI---Copilot-Municipal/blob/main/docs/evidencias/understand/alcance-archivos.json) y [su configuración](https://github.com/N-stack22/NAXJI---Copilot-Municipal/blob/main/docs/evidencias/understand/configuracion.json): 149 archivos propios, Python 112 / Web 37; Python3; estándar instalado Off, builtin On; AddFoundImportedJSFiles Off. Excluidos: node_modules, .venv/venv, dist/build, tests/docs/scripts QA, plantillas, binarios y .env. No muestres activación, licencia ni credenciales.
3. Conserva una ventana de al menos 1600 × 1000 y escala legible. Guarda las capturas completas como PNG con fecha real y registra base/commit/versión en un manifiesto complementario. No alteres ni sobrescribas los reportes históricos. Si tu versión es otra, anótala.

| Nombre sugerido | Ventana y acción | Qué debe quedar visible |
| --- | --- | --- |
| UND-GUI-01-proyecto.png | **Project → Home**, con la base correcta abierta | Título del proyecto y dashboard real. No abrir una ventana de licencia para mostrar la versión. |
| UND-GUI-02-archivos.png | Project Browser: despliega las carpetas propias; **Metrics → Browse Metrics**, selecciona la arquitectura de archivos propios | Árbol de archivos y métricas de alcance. Los cinco archivos Standard simbólicos no son propios. |
| UND-GUI-03-lineas.png | **Metrics → Browse Metrics**, selecciona el nodo agregado de archivos propios | CountLine 8807, CountLineCode 6719, CountLineComment 248, si la base coincide. Captura el valor que realmente aparezca. |
| UND-GUI-04-clases-funciones.png | En el mismo Metrics Browser, selecciona el proyecto/nodo propio | CountDeclClass 141, CountDeclFunction 696 y CountDeclMethod 224. Los métodos no se suman a funciones. |
| UND-GUI-05-complejidad.png | Metrics Browser: selecciona `documents.exportador_docx.ExportadorDocx.exportar` en `src/adapters/out/documents/exportador_docx.py` | Nombre completo, archivo y Cyclomatic 26. Puedes localizar la entidad desde la búsqueda de Understand. |
| UND-GUI-06-funciones-complejas.png | Selecciona también `GeneradorBorradorOllama.generar` y `validar_fidelidad_inspeccion`; captura cada entidad si no caben juntas | Cyclomatic original 22 y 20, respectivamente. Para la tabla completa ya existe UND-FUNCIONES-COMPLEJAS. Metrics Browser no es una tabla ordenable de todas las entidades. |
| UND-GUI-07-mantenibilidad.png | Metrics Browser: selecciona el proyecto y después un archivo propio; consulta las métricas disponibles | SonargraphMaintainability del proyecto y HalsteadMaintainIdx por archivo. Si no se ofrece una métrica, anota no disponible. No reemplazar null por cero ni convertir a porcentaje. |
| UND-GUI-08-acoplamiento.png | Metrics Browser: selecciona un archivo presente en `acoplamiento-archivos.csv` | DirectFanIn/DirectFanOut del archivo identificado; reporta sus valores reales, sin atribuirle medianas globales. |
| UND-GUI-09-arquitectura.png | **Architectures → Browse Architectures**; despliega **NAXJI Hexagonal** | Capas de la arquitectura guardada y sus archivos. Si la arquitectura no existe en esa base, no la reconstruyas y la presentes como original. |
| UND-GUI-10-dependencias.png | Clic derecho sobre **NAXJI Hexagonal → Graphical Views** y elige el gráfico de dependencias disponible | Nodos, aristas y leyenda del gráfico real. Ajusta zoom para leer las capas. |
| UND-GUI-11-estructura.png | Sobre la misma arquitectura: clic derecho **Graphical Views → Graph Architecture** (si está disponible en la versión instalada) | Estructura jerárquica de las capas; las exportaciones UND-ESTRUCTURA/UND-HEXAGONAL ya están disponibles. |
| UND-GUI-12-resultado.png | Abre la ventana de mensajes/resultados que conserve el análisis original | Resultado real de 0 errores / 224 advertencias, solo si aún está en la sesión. Si no está, deja pendiente y usa UND-ANALISIS (log histórico). No reanalizar para recrearlo. |

Los nombres de las vistas gráficas dependen de las disponibles para la entidad y versión; selecciona la variante que figure en la aplicación. Los pasos de navegación se apoyan en la documentación de SciTools: [Metrics Browser](https://docs.scitools.com/help/metrics/export-and-track-metrics.html), [Architecture Browser](https://documentation.scitools.com/help/architecture/build-and-enable-architectures.html), [abrir gráficos](https://documentation.scitools.com/help/graphs/open-a-graph.html), [Graph Architecture](https://scitools.freshdesk.com/support/solutions/articles/70000582819-api-tutorial-5-graphs). Para entender el alcance de las cifras, consulta el [README original](https://github.com/N-stack22/NAXJI---Copilot-Municipal/blob/main/docs/evidencias/understand/README.md).

## Notebook / Colab

Se localizó `PoC_RF_IA_01_MEJORADO_200_CASOS.ipynb`. SHA-256: `1e34a7d1a8680c8a892e8c239b37fd2626564079fd008deab690a84da6491cbb`, idéntico al de la auditoría. Todas sus celdas tienen las salidas vacías. Las figuras ML-NOTEBOOK, ML-ENTRENAMIENTO-DEFINIDO y ML-EVALUACION-DEFINIDA muestran su contenido original, sin ejecutarlo.

Si conservas la sesión original de Colab con resultados, abre ese notebook y captura: (a) celdas 10, 12 y 14 con las salidas de entrenamiento y duración; (b) celdas 16 y 18 con la evaluación, partición y matrices originales; (c) identificación del notebook y fecha de aquella ejecución, si la sesión la conserva. Usa nombres `ML-COLAB-01-entrenamiento.png` y `ML-COLAB-02-evaluacion.png`, sin datos privados. **No pulses Ejecutar todo ni reentrenes para llenar este vacío histórico.** Si las salidas ya no existen, registra “no conservadas”. Las métricas del test30 y sondeo60 sí tienen evidencia independiente en los JSON y gráficos incluidos.

## Predicción y servicios reales en la aplicación

Las diez HU y las tres capturas posteriores corresponden a entornos con dobles declarados. Las tres inferencias reales locales de los artefactos tienen reporte, pero no una captura de interfaz con predictor real. Si dispones de un entorno de pruebas con servicios reales, captura la solicitud y su predicción con tipo, área y advertencias; luego carga documental, recuperación/citas, revisión, decisión, versiones y exportación, identificando el entorno y el commit. No muestres tokens, contraseñas, enlaces firmados, información personal ni pantallas de configuración privada. No se han probado servicios de producción en esta recopilación.

## Despliegue externo y límites institucionales

Se entregan construcción, arranque, health y preparación de despliegue documentados. No se acredita un despliegue externo mediante esta colección. Si conservas capturas originales de un despliegue realizado, registra su fecha/commit/servicio y añade solo pantallas sin secretos. Tampoco existen mediciones de energía, CO₂, ahorro de papel, encuestas, actas o calificaciones institucionales que permitan completar esos puntos de ICACIT: mantén esa limitación.
