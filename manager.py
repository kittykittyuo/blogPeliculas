
import psycopg
from modelos import peliculas as p, usuarios as u, resenas as r
from contratos import contratos


class mng(contratos):

    def __init__(self):
        pass

    # ==========================
    # PELÍCULAS
    # ==========================

    def PostPeli(self, pelis: p, conan: psycopg.Connection) -> str:

        respuesta = conan.execute(
            """
            INSERT INTO peliculas
            (titulo, anio, portada, director, sinopsis)
            VALUES (%s, %s, %s, %s, %s)
            RETURNING id_pelicula
            """,
            (
                pelis.titulo,
                pelis.anio,
                pelis.portada,
                pelis.director,
                pelis.sinopsis
            )
        ).fetchone()

        id_pelicula = respuesta["id_pelicula"]

        for id_genero in set(pelis.generos):
            conan.execute(
                """
                INSERT INTO pelicula_generos (id_pelicula, id_genero)
                VALUES (%s, %s)
                """,
                (id_pelicula, id_genero)
            )

        conan.commit()

        return "Película añadida correctamente"


    def GetPelis(self, conan: psycopg.Connection) -> list[dict]:

        respuesta = conan.execute(
            """
            SELECT
                p.id_pelicula,
                p.titulo,
                p.anio,
                p.portada,
                p.director,
                p.sinopsis,

                COALESCE(
                    ARRAY_AGG(DISTINCT g.nombre)
                    FILTER (WHERE g.id_genero IS NOT NULL),
                    ARRAY[]::varchar[]
                ) AS generos,

                COALESCE(
                    ARRAY_AGG(DISTINCT g.id_genero)
                    FILTER (WHERE g.id_genero IS NOT NULL),
                    ARRAY[]::integer[]
                ) AS generos_ids

            FROM peliculas p

            LEFT JOIN pelicula_generos pg
                ON p.id_pelicula = pg.id_pelicula

            LEFT JOIN generos g
                ON pg.id_genero = g.id_genero

            GROUP BY p.id_pelicula

            ORDER BY p.id_pelicula
            """
        ).fetchall()

        return respuesta


    def DelPeli(self, id: int, conan: psycopg.Connection) -> str:

        respuesta = conan.execute(
            "SELECT id_pelicula FROM peliculas WHERE id_pelicula = %s",
            (id,)
        ).fetchone()

        if respuesta is None:
            return "No se encontró la película"

        conan.execute(
            "DELETE FROM pelicula_generos WHERE id_pelicula = %s",
            (id,)
        )

        conan.execute(
            "DELETE FROM resenas WHERE id_pelicula = %s",
            (id,)
        )

        conan.execute(
            "DELETE FROM peliculas WHERE id_pelicula = %s",
            (id,)
        )

        conan.commit()

        return "Película eliminada correctamente"


    def UPDpeli(self, id: int, pelis: p, conan: psycopg.Connection) -> str:

        respuesta = conan.execute(
            """
            UPDATE peliculas
            SET titulo = %s,
                anio = %s,
                portada = %s,
                director = %s,
                sinopsis = %s
            WHERE id_pelicula = %s
            """,
            (
                pelis.titulo,
                pelis.anio,
                pelis.portada,
                pelis.director,
                pelis.sinopsis,
                id
            )
        )

        if respuesta.rowcount == 0:
            return "No se encontró la película"

        conan.execute(
            "DELETE FROM pelicula_generos WHERE id_pelicula = %s",
            (id,)
        )

        for id_genero in set(pelis.generos):
            conan.execute(
                """
                INSERT INTO pelicula_generos (id_pelicula, id_genero)
                VALUES (%s, %s)
                """,
                (id, id_genero)
            )

        conan.commit()

        return "Película actualizada correctamente"


    # ==========================
    # USUARIOS
    # ==========================

    def postuser(self, user: u, conan: psycopg.Connection) -> str:

        conan.execute(
            """
            INSERT INTO usuarios (nombre, email)
            VALUES (%s, %s)
            """,
            (
                user.nombre,
                user.email
            )
        )

        conan.commit()

        return "Usuario añadido correctamente"


    def getusuarios(self, conan: psycopg.Connection) -> list[dict]:

        respuesta = conan.execute(
            """
            SELECT id_usuario, nombre, email
            FROM usuarios
            ORDER BY id_usuario
            """
        ).fetchall()

        return respuesta


    def deluser(self, id: int, conan: psycopg.Connection) -> str:

        respuesta = conan.execute(
            "SELECT id_usuario FROM usuarios WHERE id_usuario = %s",
            (id,)
        ).fetchone()

        if respuesta is None:
            return "No se encontró el usuario"

        conan.execute(
            "DELETE FROM resenas WHERE id_usuario = %s",
            (id,)
        )

        conan.execute(
            "DELETE FROM usuarios WHERE id_usuario = %s",
            (id,)
        )

        conan.commit()

        return "Usuario eliminado correctamente"


    def upduser(self, id: int, user: u, conan: psycopg.Connection) -> str:

        respuesta = conan.execute(
            """
            UPDATE usuarios
            SET nombre = %s,
                email = %s
            WHERE id_usuario = %s
            """,
            (
                user.nombre,
                user.email,
                id
            )
        )

        conan.commit()

        if respuesta.rowcount == 0:
            return "No se encontró el usuario"

        return "Usuario actualizado correctamente"


    # ==========================
    # RESEÑAS
    # ==========================

    def postresena(self, resena: r, conan: psycopg.Connection) -> str:

        conan.execute(
            """
            INSERT INTO resenas
            (id_usuario, id_pelicula, puntaje, comentario, fecha)
            VALUES (%s, %s, %s, %s, CURRENT_TIMESTAMP)
            """,
            (
                resena.id_usuario,
                resena.id_pelicula,
                resena.puntaje,
                resena.comentario
            )
        )

        conan.commit()

        return "Reseña publicada correctamente"


    def getresenas(self, conan: psycopg.Connection) -> list[dict]:

        respuesta = conan.execute(
            """
            SELECT
                id_resena,
                id_pelicula,
                puntaje,
                comentario,
                fecha
            FROM resenas
            ORDER BY fecha DESC
            """
        ).fetchall()
        return respuesta


    def delresena(self, id: int, conan: psycopg.Connection) -> str:

        respuesta = conan.execute(
            "DELETE FROM resenas WHERE id_resena = %s",
            (id,)
        )

        conan.commit()

        if respuesta.rowcount == 0:
            return "No se encontró la reseña"

        return "Reseña eliminada correctamente"


    def updresena(self, id: int, resena: r, conan: psycopg.Connection) -> str:

        respuesta = conan.execute(
            """
            UPDATE resenas
            SET puntaje = %s,
                comentario = %s
            WHERE id_resena = %s
            """,
            (
                resena.puntaje,
                resena.comentario,
                id
            )
        )

        conan.commit()

        if respuesta.rowcount == 0:
            return "No se encontró la reseña"

        return "Reseña actualizada correctamente"


    # ==========================
    # GENEROS
    # ==========================

    def GetGeneros(self, conan: psycopg.Connection):

        respuesta = conan.execute(
            "SELECT * FROM generos ORDER BY id_genero"
        ).fetchall()

        return respuesta
