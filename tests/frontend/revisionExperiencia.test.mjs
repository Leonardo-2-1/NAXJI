import assert from "node:assert/strict";
import test from "node:test";
import { montarGestion } from "./gestionHarness.mjs";

const usuario = { id: "revisor", area_id: "a1", roles: ["FUNCIONARIO", "REVISOR"] };
const original = { informe_id: "i1", solicitud_id: "s1", creado_por: "autor", propietario_id: "autor", area_destino_id: "a1", titulo: "Inspección ambiental de prueba", estado: "EN_REVISION", eventos: [],
  versiones: [{ id: "v1", numero_version: 1, autor_id: "autor", fecha: "2026-12-03T12:00:00Z", estado: "EN_REVISION", contenido: { antecedentes: "Contenido original" },
    secciones: [{ clave: "antecedentes", titulo: "Antecedentes" }], advertencias: [{ seccion: "antecedentes", motivo: "Contrasta los hechos con sus fuentes" }] }] };

test("Revisión: lectura inicial, edición explícita, cambios protegidos y versiones conservadas", async () => {
  const historial = structuredClone(original), posts = [];
  const h = await montarGestion({ ruta: "/revision?informe=i1", archivo: "RevisionInformes", usuario, adapter: async c => {
    if (c.method === "post") {
      posts.push(JSON.parse(c.data));
      const anterior = historial.versiones.at(-1);
      historial.versiones.push({ ...structuredClone(anterior), id: "v2", numero_version: 2, autor_id: "revisor", contenido: posts.at(-1).contenido });
      return structuredClone(historial);
    }
    if (c.url === "/revision/informes") return [{ id: "i1", titulo: historial.titulo, estado: historial.estado, fecha: original.versiones[0].fecha }];
    return structuredClone(historial);
  } });
  try {
    assert.equal(document.querySelector("#revision-antecedentes"), null);
    await h.act(async () => h.boton("Editar contenido").click());
    await h.campo(document.getElementById("revision-antecedentes"), "Texto revisado sin sobrescribir el anterior");
    assert.equal(document.getElementById("revision-version").disabled, true);
    assert.equal(document.querySelector(".revision-informe").disabled, true);
    assert.equal(h.boton("Aprobar versión").disabled, true);
    await h.act(async () => document.getElementById("tab-respaldo").click());
    await h.act(async () => document.getElementById("tab-documento").click());
    assert.equal(document.getElementById("revision-antecedentes").value, "Texto revisado sin sobrescribir el anterior");
    await h.act(async () => { h.boton("Guardar nueva versión").click(); h.boton("Guardar nueva versión").click(); });
    assert.equal(posts.length, 1);
    assert.equal(posts[0].numero_version, 1);
    assert.equal(historial.versiones[0].contenido.antecedentes, "Contenido original");
    assert.equal(document.getElementById("revision-version").value, "2");
    assert.match(document.querySelector('[role="status"]').textContent, /Nueva versión/);
    await h.campo(document.getElementById("revision-version"), "1");
    assert.equal(h.boton("Editar contenido"), undefined);
    assert.equal(h.boton("Aprobar versión"), undefined);
    assert.match(document.getElementById("panel-documento").textContent, /Contenido original/);
  } finally { await h.cerrar(); }
});

test("Revisión: fuentes ocultas impiden aprobar incluso con todas las justificaciones", async () => {
  const historial = structuredClone(original);
  historial.versiones[0].advertencias.push({ seccion: "fuentes", motivo: "Hay fuentes sin acceso" });
  const h = await montarGestion({ ruta: "/revision?informe=i1", archivo: "RevisionInformes", usuario, adapter: async c => c.url === "/revision/informes" ? [] : historial });
  try {
    await h.campo(document.getElementById("revision-motivo"), "Motivo registrado");
    await h.campo(document.getElementById("comprobacion-antecedentes"), "Datos contrastados");
    await h.campo(document.getElementById("comprobacion-fuentes"), "Esto no debe habilitar la aprobación");
    assert.equal(h.boton("Aprobar versión").disabled, true);
    assert.equal(h.boton("Rechazar versión").disabled, false);
    assert.match(document.querySelector('[role="alert"]').textContent, /No puedes aprobar/);
  } finally { await h.cerrar(); }
});

test("Revisión: una respuesta tardía no sustituye el informe seleccionado", async () => {
  let resolverPrimero;
  const segundo = { ...structuredClone(original), informe_id: "i2", titulo: "Segundo documento seleccionado" };
  const h = await montarGestion({ ruta: "/revision?informe=i1", archivo: "RevisionInformes", usuario, adapter: async c => {
    if (c.url === "/revision/informes") return [{ id: "i1", titulo: "Primero", estado: "EN_REVISION" }, { id: "i2", titulo: "Segundo", estado: "EN_REVISION" }];
    if (c.url.endsWith("/i1")) return await new Promise(resolve => { resolverPrimero = resolve; });
    return segundo;
  } });
  try {
    await h.act(async () => [...document.querySelectorAll(".revision-informe")][1].click());
    assert.match(document.querySelector(".revision-titulo").textContent, /Segundo documento seleccionado/);
    await h.act(async () => resolverPrimero(structuredClone(original)));
    assert.match(document.querySelector(".revision-titulo").textContent, /Segundo documento seleccionado/);
    assert.doesNotMatch(document.querySelector(".revision-titulo").textContent, /Inspección ambiental/);
  } finally { await h.cerrar(); }
});
