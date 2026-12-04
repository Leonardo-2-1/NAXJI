import { useEffect, useRef } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

import Header from "../components/Header";
import { puedeElaborar } from "../services/authService";

function MainLayout() {
  const navegacion = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    navegacion.current?.querySelector('[aria-current="page"]')?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [pathname]);
  return (
    <div className="app-container">
      <a className="skip-link" href="#contenido-principal">Saltar al contenido</a>
      <Header />

      <div className="main-container">
        <aside className="sidebar" aria-label="Navegación principal">
          <p className="sidebar-label">ESPACIO DE TRABAJO</p>

          <nav ref={navegacion} aria-label="Informes">
          {puedeElaborar() && <NavLink to="/borradores" className={({ isActive }) => isActive ? "menu-item active" : "menu-item"}>
            <span className="menu-icon" aria-hidden="true">▤</span> Borradores
          </NavLink>}
          <NavLink
            to="/nuevo-informe"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <span className="menu-icon" aria-hidden="true">▤</span> Nuevo informe
          </NavLink>
          <NavLink to="/revision" className={({ isActive }) => isActive ? "menu-item active" : "menu-item"}>
            <span className="menu-icon" aria-hidden="true">✓</span> Revisión e historial
          </NavLink>
          <NavLink to="/documentos" className={({ isActive }) => isActive ? "menu-item active" : "menu-item"}>
            <span className="menu-icon" aria-hidden="true">▥</span> Documentos
          </NavLink>
          </nav>
          <div className="sidebar-note"><strong>De la idea al documento</strong><p>Asistencia para elaborar informes con estructura y revisión humana.</p></div>
        </aside>

        <main className="content" id="contenido-principal" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
