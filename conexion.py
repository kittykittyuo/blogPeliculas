
import os, psycopg
from psycopg.rows import dict_row
from dotenv import load_dotenv

load_dotenv()

PASSWORD = os.getenv("PASSWORD_DB")

URL_SUPABASE = f"postgresql://postgres.arryfnzytvgrrwkyxoxi:{PASSWORD}@aws-0-us-east-2.pooler.supabase.com:5432/postgres?sslmode=require"


def get_connection():
    conan = psycopg.connect(URL_SUPABASE, row_factory=dict_row)

    try:
        yield conan
    finally:
        conan.close()
