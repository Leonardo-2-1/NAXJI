import os
import pytest

from src.adapters.out.persistence.postgres import SolicitudRepositoryPostgres, PostgresUnidadTrabajo
from tests.test_estructura_postgres import db_local  # noqa: F401

pytestmark = pytest.mark.skipif(not os.getenv('NAXJI_TEST_PG_PORT'), reason='Cluster PostgreSQL local aislado: opt-in')


def test_listado_postgres_filtra_propietario_estados_busqueda_y_paginacion(db_local):
    settings, uid, _, iid, _ = db_local
    with settings.connect() as c:
        otro = c.execute('INSERT INTO auth.users VALUES (gen_random_uuid()) RETURNING id').fetchone()[0]
        c.execute("INSERT INTO perfiles(id,nombres,apellidos) VALUES (%s,'Otro','QA')", (otro,))
        for usuario, asunto in [(uid, 'Parque norte'), (uid, 'Parque sur'), (otro, 'Parque privado')]:
            c.execute('INSERT INTO solicitudes(usuario_id,asunto) VALUES (%s,%s)', (usuario, asunto))
    repo = SolicitudRepositoryPostgres(PostgresUnidadTrabajo(settings))
    propios = repo.listar_borradores(uid, 1, 0, 'PARQUE') + repo.listar_borradores(uid, 1, 1, 'PARQUE')
    assert len({r.solicitud_id for r in propios}) == 2
    assert all(r.usuario_id == uid and r.informe_id is None for r in propios)
    assert len(repo.listar_borradores(None, 20, 0, 'Parque')) == 3
    assert repo.listar_borradores(uid, 20, 0, '%') == []
    assert any(r.informe_id == iid for r in repo.listar_borradores(uid, 20, 0))
    with settings.connect() as c:
        c.execute("UPDATE informes SET estado='EN_REVISION' WHERE id=%s", (iid,))
    assert not any(r.informe_id == iid for r in repo.listar_borradores(uid, 20, 0))
