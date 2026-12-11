
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import router1, router2, router3, router4

app = FastAPI(title="api de pelis")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(router1)
app.include_router(router2)
app.include_router(router3)
app.include_router(router4)
