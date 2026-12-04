import assert from "node:assert/strict";
import test from "node:test";
import { montarGestion } from "./gestionHarness.mjs";

const sid = "11111111-1111-4111-8111-111111111111", iid = "33333333-3333-4333-8333-333333333333";
const parcial = { solicitud_id: sid, usuario_id: "autor", asunto: "Solicitud parcial de prueba", estado_solicitud: "BORRADOR", informe_id: null, titulo: null, estado_informe: null, updated_at: "2026-12-03T15:00:00Z" };

test("Borradores: continuar una solicitud recupera sus datos sin crear otra", async () => {
  const peticiones = [];
  const h = await montarGestion({ ruta: "/borradores", archivo: "Borradores", usuario: { id: "autor", roles: ["FUNCIONARIO"] },
    rutas: { "/borradores": "Borradores", "/nuevo-informe": "NuevoInforme" },
    adapter: async c => {
      peticiones.push(c);
      if (c.url === "/solicitudes") return [parcial, { ...parcial, solicitud_id: "s2", informe_id: iid, estado_solicitud: "GENERADA", estado_informe: "BORRADOR", titulo: "Informe ya generado" }];
      if (["/areas", "/tipos-informe"].includes(c.url)) return [];
      if (c.url === `/solicitudes/${sid}`) return { id: sid, asunto: parcial.asunto, estado: "BORRADOR", valores: [] };
      if (c.url.endsWith("/contexto")) return null;
      throw new Error("Solicitud inesperada " + c.url);
    } });
  try {
    const enlaces = [...document.querySelectorAll("a")].filter(a => a.textContent.includes("Continuar elaboración"));
    assert.equal(enlaces.length, 2);
    assert.equal(new URL(enlaces[1].href).searchParams.get("informe"), iid);
    assert.match(document.body.textContent, /Solicitud guardada/);
    assert.match(document.body.textContent, /Borrador generado/);
    await h.act(async () => enlaces[0].click());
    assert.equal(new URL(window.location.href).searchParams.get("solicitud"), sid);
    assert.equal(document.getElementById("asunto").value, parcial.asunto);
    assert.ok(peticiones.some(c => c.url === `/solicitudes/${sid}`));
    assert.ok(peticiones.every(c => c.method === "get"));
  } finally { await h.cerrar(); }
});

test("Borradores: búsqueda, paginación real, errores recuperables y sin contenido obsoleto", async () => {
  const peticiones = []; let fallar = false;
  const h = await montarGestion({ ruta: "/borradores", archivo: "Borradores", usuario: { id: "autor", roles: ["FUNCIONARIO", "REVISOR"] },
    adapter: async c => {
      peticiones.push(c);
      if (fallar) throw Object.assign(new Error("Fallo de prueba"), { isAxiosError: true, response: { status: 503, data: { detail: "Servicio temporalmente no disponible" } } });
      return c.params.desplazamiento ? [] : Array.from({ length: 21 }, (_, n) => ({ ...parcial, solicitud_id: `s${n}` }));
    } });
  try {
    assert.equal(document.querySelectorAll(".borrador-fila").length, 20);
    assert.equal(h.boton("Siguiente").disabled, false);
    await h.act(async () => h.boton("Siguiente").click());
    assert.equal(peticiones.at(-1).params.desplazamiento, 20);
    assert.match(document.body.textContent, /No hay borradores pendientes/);
    await h.campo(document.getElementById("borradores-buscar"), "Parque");
    await h.act(async () => document.querySelector("form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
    assert.equal(peticiones.at(-1).params.busqueda, "Parque");
    assert.equal(peticiones.at(-1).params.desplazamiento, 0);
    fallar = true;
    await h.act(async () => h.boton("Actualizar").click());
    assert.match(document.querySelector('[role="alert"]').textContent, /temporalmente/);
    assert.equal(document.querySelectorAll(".borrador-fila").length, 0);
    fallar = false;
    await h.act(async () => h.boton("Volver a intentar").click());
    assert.equal(document.querySelectorAll(".borrador-fila").length, 20);
  } finally { await h.cerrar(); }
});

test("Revisor sin FUNCIONARIO no recibe un listado de elaboración", async () => {
  const h = await montarGestion({ ruta: "/borradores", archivo: "Borradores", usuario: { id: "revisor", roles: ["REVISOR"] },
    adapter: async () => { throw new Error("No debe solicitar borradores"); } });
  try { assert.match(document.body.textContent, /Este espacio es para elaborar/); assert.equal(document.querySelectorAll(".borrador-fila").length, 0); }
  finally { await h.cerrar(); }
});
