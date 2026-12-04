import { JSDOM } from "jsdom";

// React real, rutas reales y HTTP simulado. Nunca abre conexiones con Supabase.
export async function montarGestion({ ruta, archivo, usuario, adapter, rutas }) {
  const dom = new JSDOM('<div id="root"></div>', { url: `http://localhost${ruta}` });
  const anteriores = new Map();
  for (const key of ["window", "document", "navigator", "HTMLElement", "Event", "MouseEvent", "localStorage", "sessionStorage"]) {
    anteriores.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value: dom.window[key], configurable: true });
  }
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const { default: React, act } = await import("react");
  const { createRoot } = await import("react-dom/client");
  const { BrowserRouter, Routes, Route } = await import("react-router-dom");
  const { default: axios } = await import("axios");
  const { createServer } = await import("vite");
  const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom", optimizeDeps: { noDiscovery: true, include: [] } });
  const anteriorAdapter = axios.defaults.adapter;
  axios.defaults.adapter = async config => {
    const data = config.url === "/auth/config" ? { mode: "mock", persistence: "memory" } : await adapter(config);
    return { config, data, status: 200, statusText: "OK", headers: {} };
  };
  sessionStorage.setItem("naxji_demo_token", "demo-funcionario");
  const sesion = await vite.ssrLoadModule("/src/adapters/in/web/services/session.js");
  sesion.saveUser(usuario);
  const root = createRoot(document.getElementById("root"));
  const pagina = await vite.ssrLoadModule(`/src/adapters/in/web/pages/${archivo}.jsx`);
  let contenido = React.createElement(pagina.default);
  if (rutas) {
    const elementos = [];
    for (const [path, modulo] of Object.entries(rutas)) {
      const componente = await vite.ssrLoadModule(`/src/adapters/in/web/pages/${modulo}.jsx`);
      elementos.push(React.createElement(Route, { key: path, path, element: React.createElement(componente.default) }));
    }
    contenido = React.createElement(Routes, null, ...elementos);
  }
  await act(async () => root.render(React.createElement(BrowserRouter, null, contenido)));
  return {
    act, window: dom.window,
    boton: texto => [...document.querySelectorAll("button")].find(b => b.textContent.includes(texto)),
    async campo(elemento, valor) {
      await act(async () => {
        Object.getOwnPropertyDescriptor(Object.getPrototypeOf(elemento), "value").set.call(elemento, valor);
        elemento.dispatchEvent(new Event("input", { bubbles: true }));
        if (elemento.tagName === "SELECT") elemento.dispatchEvent(new Event("change", { bubbles: true }));
      });
    },
    async cerrar() {
      await act(async () => root.unmount()); axios.defaults.adapter = anteriorAdapter;
      await vite.close(); dom.window.close();
      for (const [clave, descriptor] of anteriores) {
        if (descriptor) Object.defineProperty(globalThis, clave, descriptor); else delete globalThis[clave];
      }
      delete globalThis.IS_REACT_ACT_ENVIRONMENT;
    },
  };
}
