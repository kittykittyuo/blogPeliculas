
from abc import ABC, abstractmethod
import psycopg
from modelos import peliculas as p, resenas as r, usuarios as u


class contratos(ABC):

    # PELÍCULAS

    @abstractmethod
    def PostPeli(self, pelis: p, conan: psycopg.Connection):
        pass

    @abstractmethod
    def GetPelis(self, conan: psycopg.Connection):
        pass

    @abstractmethod
    def DelPeli(self, id: int, conan: psycopg.Connection):
        pass

    @abstractmethod
    def UPDpeli(self, id: int, pelis: p, conan: psycopg.Connection):
        pass

    # USUARIOS

    @abstractmethod
    def postuser(self, user: u, conan: psycopg.Connection):
        pass

    @abstractmethod
    def getusuarios(self, conan: psycopg.Connection):
        pass

    @abstractmethod
    def deluser(self, id: int, conan: psycopg.Connection):
        pass

    @abstractmethod
    def upduser(self, id: int, user: u, conan: psycopg.Connection):
        pass

    # RESEÑAS

    @abstractmethod
    def postresena(self, resena: r, conan: psycopg.Connection):
        pass

    @abstractmethod
    def getresenas(self, conan: psycopg.Connection):
        pass

    @abstractmethod
    def delresena(self, id: int, conan: psycopg.Connection):
        pass

    @abstractmethod
    def updresena(self, id: int, resena: r, conan: psycopg.Connection):
        pass

    # GENEROS

    @abstractmethod
    def GetGeneros(self, conan: psycopg.Connection):
        pass
