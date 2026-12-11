from pydantic import BaseModel, Field


class peliculas(BaseModel):
    titulo: str
    anio: int
    portada: str
    director: str
    sinopsis: str
    generos: list[int] = Field(default_factory=list)


class usuarios(BaseModel):
    nombre: str
    email: str

class resenas(BaseModel):
    id_usuario: int | None = None
    id_pelicula: int
    puntaje: int
    comentario: str