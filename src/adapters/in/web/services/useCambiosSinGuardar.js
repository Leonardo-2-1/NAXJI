import { useEffect } from "react";

export function useCambiosSinGuardar(hayCambios) {
  useEffect(() => {
    if (!hayCambios) return;
    function advertir(event) { event.preventDefault(); event.returnValue = ""; }
    function navegar(event) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const enlace = event.target.closest?.("a[href]");
      if (!enlace || enlace.target === "_blank" || enlace.hasAttribute("download")) return;
      const destino = new URL(enlace.href, window.location.href);
      if (destino.pathname === window.location.pathname && destino.search === window.location.search && destino.origin === window.location.origin) return;
      if (!window.confirm("Tienes cambios sin guardar. ¿Quieres descartarlos y salir de este informe?")) {
        event.preventDefault(); event.stopPropagation();
      }
    }
    window.addEventListener("beforeunload", advertir);
    document.addEventListener("click", navegar, true);
    return () => { window.removeEventListener("beforeunload", advertir); document.removeEventListener("click", navegar, true); };
  }, [hayCambios]);
}
