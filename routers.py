
from fastapi import APIRouter, Depends
from conexion import get_connection
from modelos import resenas, peliculas, usuarios
import psycopg
from manager import mng


manager = mng()

router1 = APIRouter(prefix="/peliculas", tags=["peliculas"])
router2 = APIRouter(prefix="/usuarios", tags=["usuarios"])
router3 = APIRouter(prefix="/resenas", tags=["resenas"])
router4 = APIRouter(prefix="/generos", tags=["generos"])


# ==========================
# PELÍCULAS
# ==========================

@router1.get("/")
def ver_pelis(conan: psycopg.Connection = Depends(get_connection)):
    return manager.GetPelis(conan)


@router1.post("/")
def post_peli(
    peli: peliculas,
    conan: psycopg.Connection = Depends(get_connection)
):
    return manager.PostPeli(peli, conan)


@router1.delete("/{id}")
def del_peli(
    id: int,
    conan: psycopg.Connection = Depends(get_connection)
):
    return manager.DelPeli(id, conan)


@router1.put("/{id}")
def upd_peli(
    id: int,
    peli: peliculas,
    conan: psycopg.Connection = Depends(get_connection)
):
    return manager.UPDpeli(id, peli, conan)


# ==========================
# USUARIOS
# ==========================

@router2.get("/")
def ver_usuarios(conan: psycopg.Connection = Depends(get_connection)):
    return manager.getusuarios(conan)


@router2.post("/")
def post_usuario(
    usuario: usuarios,
    conan: psycopg.Connection = Depends(get_connection)
):
    return manager.postuser(usuario, conan)


@router2.delete("/{id}")
def del_usuario(
    id: int,
    conan: psycopg.Connection = Depends(get_connection)
):
    return manager.deluser(id, conan)


@router2.put("/{id}")
def upd_usuario(
    id: int,
    user: usuarios,
    conan: psycopg.Connection = Depends(get_connection)
):
    return manager.upduser(id, user, conan)


# ==========================
# RESEÑAS
# ==========================

@router3.get("/")
def ver_resenas(conan: psycopg.Connection = Depends(get_connection)):
    return manager.getresenas(conan)


@router3.post("/")
def post_resena(
    resena: resenas,
    conan: psycopg.Connection = Depends(get_connection)
):
    return manager.postresena(resena, conan)


@router3.delete("/{id}")
def del_resena(
    id: int,
    conan: psycopg.Connection = Depends(get_connection)
):
    return manager.delresena(id, conan)


@router3.put("/{id}")
def upd_resena(
    id: int,
    resena: resenas,
    conan: psycopg.Connection = Depends(get_connection)
):
    return manager.updresena(id, resena, conan)


# ==========================
# GENEROS
# ==========================

@router4.get("/")
def ver_generos(conan: psycopg.Connection = Depends(get_connection)):
    return manager.GetGeneros(conan)
